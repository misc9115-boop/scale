import { PerspectiveCamera, Vector3 } from 'three';

/**
 * Fixed-angle camera rig (D-033). The camera looks at the focus point from a fixed
 * direction, at the distance where the focus plane is exactly 1 view unit wide.
 * Everything is camera-relative: the focus point is always the origin.
 */

/**
 * Field of view: the wider of the two screen directions always spans 30°. Landscape
 * screens therefore have a 30° horizontal view, and portrait screens a 30° vertical view.
 * Capping the wider direction bounds perspective stretch on every screen shape.
 *
 * Measured by tests (D-121):
 * - At the focus depth (in the focus plane, which faces the camera), every object inside a
 *   circle around the centre whose radius is ¼ of the screen's longer side is within 1% of
 *   its true size. A sphere framed at 30% of the width at the centre appears 0.3% too wide.
 * - Towards the edges, perspective stretches objects radially (by 1/cos θ − 1 at θ off axis):
 *   about 3.5% at the midpoint of the longer edge on every screen shape, and in the corners
 *   about 4.5% on 16:9 screens, 5.5% on 4:3 and up to about 7% on square screens.
 * - Objects nearer to or farther from the camera than the focus plane look larger or smaller
 *   in proportion to their distance, as in any 3D view. On 1920×1080, an object 0.15 view
 *   widths "up" the tilted ground appears about 3.6% smaller.
 * A perspective camera is needed for the 3D depth and parallax of D-033, so it cannot be
 * exact everywhere. The owner accepted this (C-3, resolved by D-179): the 1% guarantee of
 * D-121 holds at the focus depth inside the central circle (I-010).
 */
export const MAX_FOV_DEG = 30;
/** Tilt of the viewing direction away from straight down, for depth and parallax. */
export const CAMERA_TILT_DEG = 28;

const tanHalf = (deg: number) => Math.tan((deg * Math.PI) / 360);
const fromTanHalf = (t: number) => (2 * Math.atan(t) * 180) / Math.PI;

/** Horizontal field of view for a screen shape (width ÷ height). */
export function horizontalFovDeg(aspect: number): number {
  return aspect >= 1 ? MAX_FOV_DEG : fromTanHalf(tanHalf(MAX_FOV_DEG) * aspect);
}

/** Vertical field of view (what three.js expects) for a screen shape. */
export function verticalFovDeg(aspect: number): number {
  return aspect >= 1 ? fromTanHalf(tanHalf(MAX_FOV_DEG) / aspect) : MAX_FOV_DEG;
}

/** Distance at which the focus plane is exactly 1 view unit wide (the screen width). */
export function focusDistance(aspect: number): number {
  return 0.5 / tanHalf(horizontalFovDeg(aspect));
}

/** Unit vector from the focus to the camera. */
export function viewDirection(tiltDeg = CAMERA_TILT_DEG): Vector3 {
  const t = (tiltDeg * Math.PI) / 180;
  return new Vector3(0, -Math.sin(t), Math.cos(t)).normalize();
}

export function configureCamera(camera: PerspectiveCamera, aspect: number): void {
  if (!(aspect > 0) || !Number.isFinite(aspect)) throw new Error(`Invalid aspect ratio: ${aspect}`);
  const d = focusDistance(aspect);
  camera.fov = verticalFovDeg(aspect);
  camera.aspect = aspect;
  camera.near = d * 1e-4;
  camera.far = d * 1e4;
  const dir = viewDirection();
  camera.position.copy(dir.multiplyScalar(d));
  camera.up.set(0, 1, 0);
  camera.lookAt(0, 0, 0);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);
}

/**
 * The focus plane is perpendicular to the viewing direction, so lengths measured in it
 * map to the screen without foreshortening. These basis vectors span it.
 */
export function focusPlaneBasis(): { right: Vector3; up: Vector3 } {
  const dir = viewDirection();
  const right = new Vector3(1, 0, 0);
  // Screen-up: perpendicular to both the viewing direction and screen-right.
  const up = new Vector3().crossVectors(dir, right).normalize();
  return { right, up };
}
