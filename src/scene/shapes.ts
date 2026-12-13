import {
  BufferGeometry,
  Float32BufferAttribute,
  Line,
  LineBasicMaterial,
  LineDashedMaterial,
  LineLoop,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  type Object3D,
} from 'three';
import type { SceneObject } from './model';

/** Unit-radius geometries shared by all objects; each object is scaled to its true size. */
const sphereGeometry = new SphereGeometry(1, 48, 32);

function circleGeometry(segments = 128): BufferGeometry {
  const pts: number[] = [];
  for (let i = 0; i < segments; i += 1) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(Math.cos(a), Math.sin(a), 0);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pts, 3));
  return g;
}
const ringGeometry = circleGeometry();

const markerGeometry = (() => {
  const g = new BufferGeometry();
  g.setAttribute(
    'position',
    new Float32BufferAttribute([-1, 0, 0, -0.3, 0, 0, 0.3, 0, 0, 1, 0, 0, 0, -1, 0, 0, -0.3, 0, 0, 0.3, 0, 0, 1, 0], 3),
  );
  return g;
})();

export interface RenderedObject {
  readonly root: Object3D;
  setOpacity(opacity: number): void;
}

/** Builds the three.js object for a scene object (prototype shapes). */
export function buildShape(obj: SceneObject): RenderedObject {
  switch (obj.shape) {
    case 'sphere': {
      const material = new MeshStandardMaterial({ color: obj.color, roughness: 0.85, metalness: 0, transparent: true });
      const mesh = new Mesh(sphereGeometry, material);
      return { root: mesh, setOpacity: (a) => setMaterialOpacity(material, a) };
    }
    case 'region': {
      const material = new LineBasicMaterial({ color: obj.color, transparent: true });
      const line = new LineLoop(ringGeometry, material);
      return { root: line, setOpacity: (a) => setMaterialOpacity(material, a * 0.8) };
    }
    case 'limit': {
      // Only an upper limit is known: a dashed outline, never a solid body (D-024, D-054).
      const material = new LineDashedMaterial({ color: obj.color, dashSize: 0.12, gapSize: 0.1, transparent: true });
      const line = new Line(ringGeometry.clone(), material);
      line.computeLineDistances();
      return { root: line, setOpacity: (a) => setMaterialOpacity(material, a) };
    }
    case 'marker': {
      const material = new LineBasicMaterial({ color: obj.color, transparent: true });
      const line = new LineSegments(markerGeometry, material);
      return { root: line, setOpacity: (a) => setMaterialOpacity(material, a) };
    }
  }
}

function setMaterialOpacity(material: { opacity: number; depthWrite: boolean; needsUpdate: boolean }, a: number) {
  material.opacity = a;
  material.depthWrite = a > 0.99;
}
