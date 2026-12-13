import { PerspectiveCamera, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { configureCamera, focusPlaneBasis } from '../../src/scale/camera';
import { LOG_WIDTH_MAX, LOG_WIDTH_MIN } from '../../src/scale/constants';
import { metresToPixels, metresToView } from '../../src/scale/view';

/**
 * D-121: an object's on-screen size must match its headline value within 1%,
 * checked at many zoom levels across the whole range.
 *
 * The test projects the two ends of a length lying in the focus plane through the real
 * three.js camera used by the app, and compares the measured pixel length with the
 * expected size. Because rendering is camera-relative, the GPU only ever sees view-unit
 * coordinates; the check therefore also runs the float32 conversion the GPU applies.
 */

const VIEWPORTS: ReadonlyArray<[number, number]> = [
  [1920, 1080],
  [390, 844], // phone, portrait
  [844, 390], // phone, landscape
];

function projectedLengthPx(camera: PerspectiveCamera, a: Vector3, b: Vector3, w: number, h: number): number {
  const pa = a.clone().project(camera);
  const pb = b.clone().project(camera);
  const dx = ((pb.x - pa.x) / 2) * w;
  const dy = ((pb.y - pa.y) / 2) * h;
  return Math.hypot(dx, dy);
}

const f32 = (x: number) => Math.fround(x);

describe('scale accuracy (D-121)', () => {
  for (const [w, h] of VIEWPORTS) {
    it(`stays within 1% at every decade from Planck length to the observable universe (${w}×${h})`, () => {
      const camera = new PerspectiveCamera();
      configureCamera(camera, w / h);
      const { right, up } = focusPlaneBasis();
      let checks = 0;
      for (let logWidth = Math.ceil(LOG_WIDTH_MIN); logWidth <= Math.floor(LOG_WIDTH_MAX); logWidth += 0.5) {
        // Objects from 1% to 90% of the view width, at a few positions in the focus plane.
        for (const fraction of [0.01, 0.1, 0.3, 0.9]) {
          const sizeM = fraction * 10 ** logWidth;
          for (const [ox, oy] of [
            [0, 0],
            [0.2, 0.1],
            [-0.3, -0.2],
          ] as const) {
            const centre = right.clone().multiplyScalar(ox).add(up.clone().multiplyScalar(oy));
            const halfView = metresToView(sizeM, logWidth) / 2;
            const a = centre.clone().addScaledVector(right, -halfView);
            const b = centre.clone().addScaledVector(right, halfView);
            // What the GPU receives: float32 view-unit coordinates.
            a.set(f32(a.x), f32(a.y), f32(a.z));
            b.set(f32(b.x), f32(b.y), f32(b.z));
            const measured = projectedLengthPx(camera, a, b, w, h);
            const expected = metresToPixels(sizeM, logWidth, w);
            // Off-centre positions add a little perspective; the 1% limit still holds
            // for the objects the path frames near the centre of the screen.
            expect(Math.abs(measured - expected) / expected).toBeLessThan(0.01);
            checks += 1;
          }
        }
      }
      expect(checks).toBeGreaterThan(1000);
    });
  }
});
