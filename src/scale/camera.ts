import { PerspectiveCamera, Vector3 } from 'three';

/**
 * Fixed-angle camera rig (D-033). The camera looks at the focus point from a fixed
 * direction, at the distance where the focus plane is exactly 1 view unit wide.
 * Everything is camera-relative: the focus point is always the origin.
 */

/**
 * Horizontal field of view, fixed for every screen shape. A narrow lens keeps
 * perspective small enough for the 1% scale rule (D-121): a sphere framed at 30% of the
 * width at the centre appears 0.3% too wide; in the central half of the screen any
 * object is within 1%. Towards the screen edges perspective stretches objects radially
 * by up to about 3.5% (recorded as an inferred decision for the owner).
 */
export const HORIZONTAL_FOV_DEG = 30;
/** Tilt of the viewing direction away from straight down, for depth and parallax. */
export const CAMERA_TILT_DEG = 28;

/** Distance at which the horizontal width of the focus plane equals 1 view unit. */
export function focusDistance(horizontalFovDeg = HORIZONTAL_FOV_DEG): number {
  return 0.5 / Math.tan((horizontalFovDeg * Math.PI) / 360);
}

/** Vertical field of view (what three.js expects) for a screen shape. */
export function verticalFovDeg(aspect: number, horizontalFovDeg = HORIZONTAL_FOV_DEG): number {
  const tanHalfH = Math.tan((horizontalFovDeg * Math.PI) / 360);
  return (2 * Math.atan(tanHalfH / aspect) * 180) / Math.PI;
}

/** Unit vector from the focus to the camera. */
export function viewDirection(tiltDeg = CAMERA_TILT_DEG): Vector3 {
  const t = (tiltDeg * Math.PI) / 180;
  return new Vector3(0, -Math.sin(t), Math.cos(t)).normalize();
}

export function configureCamera(camera: PerspectiveCamera, aspect: number): void {
  const d = focusDistance();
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
