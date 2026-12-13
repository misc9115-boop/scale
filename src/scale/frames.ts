/**
 * Nested scale frames (D-118).
 *
 * D-118 describes positions as "a local value plus a power of ten". A float64 already
 * stores exactly that (a 53-bit mantissa and an exponent from 1e-308 to 1e308), so each
 * offset is a plain float64 in metres. (Recorded as an inferred decision for the owner.)
 *
 * Every object is placed relative to its parent by an offset in metres, stored as a
 * float64. A float64 easily holds any single value from 1e-35 to 1e27; precision is
 * lost only when very different magnitudes are added together. So the vector between
 * two objects is never computed through the root: it is summed only from their lowest
 * common ancestor downwards. Near the camera focus the offsets involved are therefore
 * of the same order as the view, and rendering stays camera-relative.
 */

export type Vec3 = readonly [number, number, number];

export interface FrameNode {
  readonly id: string;
  /** Parent frame id; null only for the root. */
  readonly parentId: string | null;
  /** Position of this node's centre relative to its parent's centre, in metres. */
  readonly offsetM: Vec3;
}

export class FrameTree {
  private readonly nodes = new Map<string, FrameNode>();
  private readonly depthCache = new Map<string, number>();

  constructor(nodes: Iterable<FrameNode>) {
    for (const node of nodes) {
      if (this.nodes.has(node.id)) throw new Error(`Duplicate frame id: ${node.id}`);
      this.nodes.set(node.id, node);
    }
    const roots = [...this.nodes.values()].filter((n) => n.parentId === null);
    if (roots.length !== 1) throw new Error(`A frame tree needs exactly one root, found ${roots.length}`);
    for (const node of this.nodes.values()) {
      if (!node.offsetM.every(Number.isFinite)) throw new Error(`Frame ${node.id} has a non-finite offset`);
      if (node.parentId !== null && !this.nodes.has(node.parentId)) {
        throw new Error(`Frame ${node.id} has unknown parent ${node.parentId}`);
      }
      this.depth(node.id); // also detects cycles
    }
  }

  has(id: string): boolean {
    return this.nodes.has(id);
  }

  get(id: string): FrameNode {
    const node = this.nodes.get(id);
    if (!node) throw new Error(`Unknown frame id: ${id}`);
    return node;
  }

  depth(id: string): number {
    const cached = this.depthCache.get(id);
    if (cached !== undefined) return cached;
    let depth = 0;
    let current = this.get(id);
    const seen = new Set<string>([id]);
    while (current.parentId !== null) {
      if (seen.has(current.parentId)) throw new Error(`Cycle in frame tree at ${current.parentId}`);
      seen.add(current.parentId);
      current = this.get(current.parentId);
      depth += 1;
    }
    this.depthCache.set(id, depth);
    return depth;
  }

  /** Lowest common ancestor of two frames (a frame is its own ancestor). */
  lowestCommonAncestor(a: string, b: string): string {
    let x = a;
    let y = b;
    let dx = this.depth(x);
    let dy = this.depth(y);
    while (dx > dy) {
      x = this.get(x).parentId as string;
      dx -= 1;
    }
    while (dy > dx) {
      y = this.get(y).parentId as string;
      dy -= 1;
    }
    while (x !== y) {
      x = this.get(x).parentId as string;
      y = this.get(y).parentId as string;
    }
    return x;
  }

  /** Position of `id` relative to its ancestor `ancestorId`, in metres. */
  private offsetFromAncestor(id: string, ancestorId: string): [number, number, number] {
    // Only the lowest-common-ancestor step protects precision: below the ancestor the
    // offsets are of the order of the two objects' separation, so nothing is swamped.
    const chain: FrameNode[] = [];
    let current = this.get(id);
    while (current.id !== ancestorId) {
      chain.push(current);
      if (current.parentId === null) throw new Error(`${ancestorId} is not an ancestor of ${id}`);
      current = this.get(current.parentId);
    }
    const out: [number, number, number] = [0, 0, 0];
    for (let i = chain.length - 1; i >= 0; i -= 1) {
      const o = (chain[i] as FrameNode).offsetM;
      out[0] += o[0];
      out[1] += o[1];
      out[2] += o[2];
    }
    return out;
  }

  /** Vector from frame `from` to frame `to`, in metres, summed below their common ancestor. */
  vectorBetween(from: string, to: string): [number, number, number] {
    const lca = this.lowestCommonAncestor(from, to);
    const a = this.offsetFromAncestor(to, lca);
    const b = this.offsetFromAncestor(from, lca);
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  }
}
