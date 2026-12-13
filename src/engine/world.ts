import { FrameTree } from '../scale/frames';
import { assertValidStops, type PathStop } from '../scale/focus';
import type { Scene, SceneObject } from '../scene/model';

/** Prepared, immutable view of a scene for the renderer and the interface. */
export class World {
  readonly tree: FrameTree;
  readonly objects: readonly SceneObject[];
  readonly byId: ReadonlyMap<string, SceneObject>;
  /** The main path from the Planck length to the observable universe, smallest first. */
  readonly pathStops: readonly PathStop[];
  readonly start: SceneObject;
  readonly gapUpperM: number;

  constructor(scene: Scene) {
    this.objects = scene.objects;
    this.tree = new FrameTree(scene.objects.map((o) => ({ id: o.id, parentId: o.parentId, offsetM: o.offsetM })));
    this.byId = new Map(scene.objects.map((o) => [o.id, o]));
    this.pathStops = scene.objects
      .filter((o) => o.role === 'path')
      .map((o) => ({ id: o.id, sizeM: o.sizeM }))
      .sort((a, b) => a.sizeM - b.sizeM);
    assertValidStops(this.pathStops);
    const start = this.byId.get(scene.startId);
    if (!start) throw new Error(`Unknown start object ${scene.startId}`);
    this.start = start;
    this.gapUpperM = scene.gapUpperM;
  }

  get(id: string): SceneObject {
    const o = this.byId.get(id);
    if (!o) throw new Error(`Unknown object ${id}`);
    return o;
  }
}
