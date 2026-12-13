import { PerspectiveCamera, Vector3 } from 'three';

/**
 * Fixed-angle camera rig (D-033). The camera looks at the focus point from a fixed
 * direction, at the distance where the focus plane is exactly 1 view unit wide.
 * Everything is camera-relative: the focus point is always the origin.
 */

export const VERTICAL_FOV_DEG = 40;
/** Tilt of the viewing direction away from straight down, for depth and parallax. */
export const CAMERA_TILT_DEG = 28;

/** Distance at which the horizontal width of the focus plane equals 1 view unit. */
export function focusDistance(aspect: number, verticalFovDeg = VERTICAL_FOV_DEG): number {
  const halfV = (verticalFovDeg * Math.PI) / 360;
  const tanHalfH = Math.tan(halfV) * aspect;
  return 0.5 / tanHalfH;
}

/** Unit vector from the focus to the camera. */
export function viewDirection(tiltDeg = CAMERA_TILT_DEG): Vector3 {
  const t = (tiltDeg * Math.PI) / 180;
  return new Vector3(0, -Math.sin(t), Math.cos(t)).normalize();
}

export function configureCamera(camera: PerspectiveCamera, aspect: number): void {
  const d = focusDistance(aspect, VERTICAL_FOV_DEG);
  camera.fov = VERTICAL_FOV_DEG;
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
  const up = new Vector3().crossVectors(dir, right).normalize().negate();
  return { right, up };
}
