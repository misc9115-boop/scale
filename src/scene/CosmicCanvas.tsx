import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { Group, PerspectiveCamera, Vector3 } from 'three';
import type { Runtime } from '../engine/runtime';
import { configureCamera, viewDirection } from '../scale/camera';
import { formatHuman } from '../scale/units';
import { metresToPixels, opacityForPixelSize } from '../scale/view';
import { OverlayLayer, type LabelItem } from '../ui/overlay';
import { buildShape, type RenderedObject } from './shapes';

/**
 * Depth precision (D-119): reversed-Z where the device supports EXT_clip_control,
 * logarithmic depth otherwise.
 */
function depthOptions(): { reversedDepthBuffer?: boolean; logarithmicDepthBuffer?: boolean } {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return {};
    const reversed = gl.getExtension('EXT_clip_control') !== null;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return reversed ? { reversedDepthBuffer: true } : { logarithmicDepthBuffer: true };
  } catch {
    return {};
  }
}

export function hasWebGL2(): boolean {
  try {
    return document.createElement('canvas').getContext('webgl2') !== null;
  } catch {
    return false;
  }
}

interface Props {
  runtime: Runtime;
  overlayContainer: HTMLElement | null;
}

export function CosmicCanvas({ runtime, overlayContainer }: Props) {
  const gl = useMemo(() => ({ antialias: true, powerPreference: 'high-performance' as const, ...depthOptions() }), []);
  return (
    <Canvas
      className="cosmic-canvas"
      gl={gl}
      dpr={[1, 2]}
      camera={{ fov: 40, near: 0.001, far: 1000, position: [0, 0, 2] }}
      aria-label="Cosmic Scale view"
    >
      <color attach="background" args={['#0b0e14']} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[-1, 0.6, 1.4]} intensity={2.2} />
      <World runtime={runtime} overlayContainer={overlayContainer} />
    </Canvas>
  );
}

function World({ runtime, overlayContainer }: Props) {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);
  const groupRef = useRef<Group>(null);
  const rendered = useMemo(() => {
    const map = new Map<string, RenderedObject>();
    for (const obj of runtime.world.objects) map.set(obj.id, buildShape(obj));
    return map;
  }, [runtime]);
  const overlayRef = useRef<OverlayLayer | null>(null);

  useEffect(() => {
    // The canvas can briefly measure 0 × 0 while the page lays out.
    if (size.width > 0 && size.height > 0) configureCamera(camera, size.width / size.height);
  }, [camera, size.width, size.height]);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    for (const r of rendered.values()) group.add(r.root);
    return () => {
      for (const r of rendered.values()) group.remove(r.root);
    };
  }, [rendered]);

  useEffect(() => {
    if (!overlayContainer) return;
    const layer = new OverlayLayer(overlayContainer, (id) => runtime.flyToObject(id));
    overlayRef.current = layer;
    return () => {
      layer.dispose();
      overlayRef.current = null;
    };
  }, [overlayContainer, runtime]);

  const tmp = useMemo(() => [0, 0, 0] as [number, number, number], []);
  const v = useMemo(() => new Vector3(), []);
  const toCamera = useMemo(() => viewDirection(), []);

  useFrame((_, dt) => {
    runtime.tick(dt);
    const L = runtime.logWidth;
    const w = size.width;
    const h = size.height;
    const labels: LabelItem[] = [];
    for (const obj of runtime.world.objects) {
      const r = rendered.get(obj.id);
      if (!r) continue;
      const diameterPx = metresToPixels(obj.sizeM, L, w);
      // Markers and limits stay visible a little longer: they have no body to see.
      const opacity = opacityForPixelSize(diameterPx, w);
      if (opacity <= 0.001) {
        r.root.visible = false;
        continue;
      }
      runtime.viewPosition(obj.id, tmp);
      // Cull objects far outside the view before the GPU's float32 conversion, which
      // would lose their precision anyway (D-118, D-119).
      if (Math.abs(tmp[0]) > CULL_VIEW_UNITS || Math.abs(tmp[1]) > CULL_VIEW_UNITS || Math.abs(tmp[2]) > CULL_VIEW_UNITS) {
        r.root.visible = false;
        continue;
      }
      const radius = (diameterPx / w) / 2; // view units
      r.root.visible = true;
      r.root.position.set(tmp[0], tmp[1], tmp[2]);
      r.root.scale.setScalar(radius);
      if (obj.shape !== 'sphere') r.root.quaternion.identity();
      r.setOpacity(opacity);

      // Labels for path objects and hotspots for side trips (D-034, D-037).
      const labelled =
        (obj.role === 'path' && diameterPx >= 10 && diameterPx <= w * 1.6) ||
        (obj.role === 'side-trip' && diameterPx >= 1 && diameterPx <= w * 1.6) ||
        obj.id === runtime.overrideId;
      if (!labelled) continue;
      v.set(tmp[0], tmp[1], tmp[2]);
      // Skip objects behind or far outside the view.
      if (v.dot(toCamera) > 1.5) continue;
      v.project(camera);
      const sx = ((v.x + 1) / 2) * w;
      const sy = ((1 - v.y) / 2) * h;
      if (sx < -w * 0.2 || sx > w * 1.2 || sy < -h * 0.2 || sy > h * 1.2) continue;
      labels.push({
        id: obj.id,
        text: obj.name,
        detail: describeSize(obj.shape, obj.sizeM, obj.placeholder),
        x: sx,
        y: sy,
        r: Math.max(diameterPx / 2, 4),
        kind: obj.role === 'side-trip' ? 'side-trip' : 'path',
        opacity: Math.min(1, opacity * 1.2),
      });
    }
    // Most relevant first: closest to the framing size.
    labels.sort((a, b) => Math.abs(Math.log(a.r / (w * 0.15))) - Math.abs(Math.log(b.r / (w * 0.15))));
    const overlay = overlayRef.current;
    if (overlay) {
      overlay.update(labels, w, h);
      v.set(0, 0, 0).project(camera);
      overlay.updateGapRings(runtime.inGap, ((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h, L, w);
    }
  });

  return <group ref={groupRef} />;
}

/** Objects farther than this from the focus, in view widths, are not drawn. */
const CULL_VIEW_UNITS = 1e4;

function describeSize(shape: string, sizeM: number, placeholder: boolean): string {
  const tag = placeholder ? ' · placeholder' : '';
  if (shape === 'limit') return `no measured size; smaller than ${formatHuman(sizeM, 2).text}${tag}`;
  if (shape === 'marker') return `theoretical scale · ${formatHuman(sizeM, 4).text}${tag}`;
  return `${formatHuman(sizeM, 2).text}${tag}`;
}
