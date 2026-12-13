import { PerspectiveCamera, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { configureCamera, focusPlaneBasis } from '../../src/scale/camera';
import { FRAMING_FRACTION, LOG_WIDTH_MAX, LOG_WIDTH_MIN, PLANCK_LENGTH_M } from '../../src/scale/constants';
import { framedLogWidth, pathFocus, positionFromFocusM } from '../../src/scale/focus';
import { FrameTree } from '../../src/scale/frames';
import { metresToPixels, metresToView } from '../../src/scale/view';

/**
 * D-121: an object's on-screen size must match its headline value within 1%,
 * checked at many zoom levels across the whole range.
 *
 * Expected pixel sizes are written out here independently (size ÷ view width × screen
 * width); the measured sizes come from projecting real sphere surfaces through the same
 * three.js camera the app uses, after the float32 conversion the GPU applies.
 */

const VIEWPORTS: ReadonlyArray<[number, number]> = [
  [1920, 1080],
  [390, 844], // phone, portrait
  [844, 390], // phone, landscape
];

const f32 = (v: Vector3) => v.set(Math.fround(v.x), Math.fround(v.y), Math.fround(v.z));

/** Fibonacci-sphere sample points on a unit sphere. */
const SPHERE_POINTS: Vector3[] = (() => {
  const pts: Vector3[] = [];
  const n = 6000;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i += 1) {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    pts.push(new Vector3(Math.cos(golden * i) * r, y, Math.sin(golden * i) * r));
  }
  return pts;
})();

/** On-screen width and height (CSS px) of a sphere's outline. */
function sphereExtentPx(camera: PerspectiveCamera, centre: Vector3, radius: number, w: number, h: number) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  const p = new Vector3();
  for (const s of SPHERE_POINTS) {
    p.copy(s).multiplyScalar(radius).add(centre);
    f32(p).project(camera);
    const x = ((p.x + 1) / 2) * w;
    const y = ((1 - p.y) / 2) * h;
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }
  return { width: maxX - minX, height: maxY - minY };
}

describe('view-unit conversion', () => {
  it('matches hand-computed values', () => {
    expect(metresToView(1.7, Math.log10(5.6666666666))).toBeCloseTo(0.3, 9);
    expect(metresToPixels(1.616255e-35, -34, 1000)).toBeCloseTo(1.616255e-35 / 1e-34 * 1000, 9);
    expect(metresToPixels(8.8e26, 27, 390)).toBeCloseTo(0.88 * 390, 9);
  });
});

describe('scale accuracy of spheres (D-121)', () => {
  for (const [w, h] of VIEWPORTS) {
    it(`centred objects framed at 1–30% are within 1% at every decade (${w}×${h})`, () => {
      const camera = new PerspectiveCamera();
      configureCamera(camera, w / h);
      let checks = 0;
      for (let logWidth = Math.ceil(LOG_WIDTH_MIN); logWidth <= Math.floor(LOG_WIDTH_MAX); logWidth += 1) {
        for (const fraction of [0.01, 0.1, FRAMING_FRACTION]) {
          const sizeM = fraction * 10 ** logWidth;
          const expectedPx = fraction * w; // independent of the code under test
          const radiusView = metresToView(sizeM, logWidth) / 2;
          const { width, height } = sphereExtentPx(camera, new Vector3(), radiusView, w, h);
          expect(Math.abs(width - expectedPx) / expectedPx).toBeLessThan(0.01);
          expect(Math.abs(height - expectedPx) / expectedPx).toBeLessThan(0.01);
          checks += 1;
        }
      }
      expect(checks).toBeGreaterThan(150);
    });

    it(`objects at the focus depth within a quarter of the longer side of the centre are within 1% (${w}×${h})`, () => {
      // D-121 as reworded by D-179 (region from I-010): perspective
      // stretches off-axis objects, so the 1% guarantee covers a circle around the centre
      // whose radius is ¼ of the screen's longer side (about 7.6° off axis).
      const camera = new PerspectiveCamera();
      configureCamera(camera, w / h);
      const { right, up } = focusPlaneBasis();
      const radiusView = (0.25 * Math.max(w, h)) / w; // the focus plane is 1 view unit wide
      for (let k = 0; k < 8; k += 1) {
        const a = (k * Math.PI) / 4;
        const centre = right
          .clone()
          .multiplyScalar(radiusView * Math.cos(a))
          .add(up.clone().multiplyScalar(radiusView * Math.sin(a)));
        const expectedPx = 0.1 * w;
        const { width, height } = sphereExtentPx(camera, centre, 0.05, w, h);
        expect(Math.abs(width - expectedPx) / expectedPx).toBeLessThan(0.01);
        expect(Math.abs(height - expectedPx) / expectedPx).toBeLessThan(0.01);
      }
    });
  }

  for (const [w, h] of VIEWPORTS) {
    it(`edge stretch is bounded on every screen shape (${w}×${h})`, () => {
      // Documents the off-axis limit honestly: at the midpoint of the longer edge, a small
      // sphere appears at most about 3.5% too large along the radial direction.
      const camera = new PerspectiveCamera();
      configureCamera(camera, w / h);
      const { right, up } = focusPlaneBasis();
      const landscape = w >= h;
      const halfView = landscape ? 0.5 : (0.5 * h) / w;
      const centre = (landscape ? right : up).clone().multiplyScalar(halfView * 0.98);
      const expectedPx = 0.02 * w;
      const { width, height } = sphereExtentPx(camera, centre, 0.01, w, h);
      const radial = landscape ? width : height;
      const stretch = radial / expectedPx - 1;
      expect(stretch).toBeGreaterThan(0.02);
      expect(stretch).toBeLessThan(0.036);
    });
  }

  it('objects off the focus plane change size with depth, as perspective requires (D-033)', () => {
    // Documents the perspective effect accepted by D-179 (C-3): with the camera tilted 28°, a point
    // 0.15 view widths along world +y is farther from the camera by 0.15·sin 28°, so it appears
    // smaller by d / (d + 0.15·sin 28°).
    const [w, h] = [1920, 1080];
    const camera = new PerspectiveCamera();
    configureCamera(camera, w / h);
    const d = 0.5 / Math.tan((15 * Math.PI) / 180);
    const expectedRatio = d / (d + 0.15 * Math.sin((28 * Math.PI) / 180)); // ≈ 0.964
    const { width } = sphereExtentPx(camera, new Vector3(0, 0.15, 0), 0.01, w, h);
    const ratio = width / (0.02 * w);
    expect(Math.abs(ratio - expectedRatio)).toBeLessThan(0.005);
    expect(1 - ratio).toBeGreaterThan(0.02);
  });

  it('screen-up in the focus plane points up the screen', () => {
    const camera = new PerspectiveCamera();
    configureCamera(camera, 16 / 9);
    const p = focusPlaneBasis().up.clone().multiplyScalar(0.1).project(camera);
    expect(p.y).toBeGreaterThan(0);
  });
});

describe('full pipeline at the extremes of the range (D-118, D-121)', () => {
  // A deep tree: universe → galaxy → star → planet → person → finger → atom → proton → marker.
  const tree = new FrameTree([
    { id: 'universe', parentId: null, offsetM: [0, 0, 0] },
    { id: 'galaxy', parentId: 'universe', offsetM: [3.1e24, -1.7e24, 0] },
    { id: 'star', parentId: 'galaxy', offsetM: [2.6e20, 1.1e19, 1e17] },
    { id: 'planet', parentId: 'star', offsetM: [1.496e11, 2e9, 0] },
    { id: 'person', parentId: 'planet', offsetM: [0, 0, 6.371e6] },
    { id: 'finger', parentId: 'person', offsetM: [0.31, 0.42, 0.93] },
    { id: 'atom', parentId: 'finger', offsetM: [1.3e-9, -2.2e-9, 0] },
    { id: 'proton', parentId: 'atom', offsetM: [1.1e-15, 0.7e-15, 0] },
    { id: 'marker', parentId: 'proton', offsetM: [2e-16, 1e-16, 0] },
  ]);
  const sizes: Record<string, number> = {
    marker: PLANCK_LENGTH_M,
    proton: 1.68e-15,
    atom: 3.4e-10,
    person: 1.7,
    planet: 1.2742e7,
    galaxy: 9.5e20,
    universe: 8.8e26,
  };
  const stops = Object.entries(sizes)
    .map(([id, sizeM]) => ({ id, sizeM }))
    .sort((a, b) => a.sizeM - b.sizeM);

  for (const [w, h] of [[1920, 1080], [390, 844]] as const) {
    it(`each stop, framed, lands at the centre at its true size (${w}×${h})`, () => {
      const camera = new PerspectiveCamera();
      configureCamera(camera, w / h);
      for (const { id, sizeM } of stops) {
        const logWidth = framedLogWidth(sizeM);
        const focus = pathFocus(stops, logWidth);
        const m = positionFromFocusM(tree, focus, null, 0, id);
        const centre = new Vector3(metresToView(m[0], logWidth), metresToView(m[1], logWidth), metresToView(m[2], logWidth));
        expect(centre.length()).toBeLessThan(1e-6);
        const radius = metresToView(sizeM, logWidth) / 2;
        const { width } = sphereExtentPx(camera, centre, radius, w, h);
        const expectedPx = FRAMING_FRACTION * w;
        expect(Math.abs(width - expectedPx) / expectedPx).toBeLessThan(0.01);
      }
    });
  }

  it('places both stops exactly while the focus glides between them, at every decade', () => {
    let checked = 0;
    for (let i = 0; i < stops.length - 1; i += 1) {
      const a = stops[i] as { id: string; sizeM: number };
      const b = stops[i + 1] as { id: string; sizeM: number };
      const ab = tree.vectorBetween(a.id, b.id);
      const abLength = Math.hypot(...ab);
      for (const t of [0.35, 0.5, 0.65]) {
        const logWidth = framedLogWidth(a.sizeM) + t * (framedLogWidth(b.sizeM) - framedLogWidth(a.sizeM));
        const focus = pathFocus(stops, logWidth);
        expect(focus.towardId).toBe(b.id);
        expect(focus.weight).toBeGreaterThan(0);
        const pa = positionFromFocusM(tree, focus, null, 0, a.id);
        const pb = positionFromFocusM(tree, focus, null, 0, b.id);
        for (let k = 0; k < 3; k += 1) {
          // The focus sits on the segment from a to b, a fraction `weight` of the way.
          expect(Math.abs(pa[k] + focus.weight * (ab[k] as number))).toBeLessThan(1e-12 * abLength);
          expect(Math.abs(pb[k] - (1 - focus.weight) * (ab[k] as number))).toBeLessThan(1e-12 * abLength);
          // In view units the positions stay finite and exact enough for float32.
          expect(Number.isFinite(metresToView(pb[k] as number, logWidth))).toBe(true);
        }
        checked += 1;
      }
    }
    expect(checked).toBe(3 * (stops.length - 1));
  });

  it('keeps a Planck-scale offset exact while focused deep inside the tree', () => {
    const logWidth = Math.log10(PLANCK_LENGTH_M / FRAMING_FRACTION);
    const focus = pathFocus(stops, logWidth);
    const m = positionFromFocusM(tree, focus, null, 0, 'proton');
    // The proton sits 2e-16 m from the marker: about 4e18 view widths away, and finite.
    expect(m[0]).toBeCloseTo(-2e-16, 30);
    expect(Number.isFinite(metresToView(m[0], logWidth))).toBe(true);
  });
});
