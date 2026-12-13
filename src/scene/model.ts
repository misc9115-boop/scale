import type { Vec3 } from '../scale/frames';

/** How an object is drawn in the prototype. */
export type Shape =
  | 'sphere' // a body with a real extent
  | 'region' // an area on a surface or a structure (outline ring)
  | 'limit' // only an upper limit on size is known: dashed outline, never a solid body
  | 'marker'; // a theoretical scale, not an object (the Planck length)

export interface SceneObject {
  readonly id: string;
  readonly name: string;
  readonly parentId: string | null;
  /** Centre relative to the parent's centre, in metres. */
  readonly offsetM: Vec3;
  /** Characteristic size (diameter, or the stated length) in metres. */
  readonly sizeM: number;
  readonly shape: Shape;
  /** On the main path (labelled automatically, D-037) or a side trip (D-034). */
  readonly role: 'path' | 'side-trip' | 'frame';
  readonly color: string;
  /**
   * True while the value is a rough prototype placeholder, not a sourced value.
   * Placeholders are labelled as such on screen and never presented as science.
   */
  readonly placeholder: boolean;
}

export interface Scene {
  readonly objects: readonly SceneObject[];
  /** log10 of the largest size inside the unknown gap (the quark size limit). */
  readonly gapUpperM: number;
  /** Object the experience starts on (D-021, D-164). */
  readonly startId: string;
}
