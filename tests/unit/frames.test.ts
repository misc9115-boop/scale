import { describe, expect, it } from 'vitest';
import { FrameTree } from '../../src/scale/frames';

const tree = new FrameTree([
  { id: 'universe', parentId: null, offsetM: [0, 0, 0] },
  { id: 'galaxy', parentId: 'universe', offsetM: [3e24, 1e24, 0] },
  { id: 'star', parentId: 'galaxy', offsetM: [2.6e20, 0, 1e17] },
  { id: 'planet', parentId: 'star', offsetM: [1.496e11, 0, 0] },
  { id: 'person', parentId: 'planet', offsetM: [0, 0, 6.371e6] },
  { id: 'finger', parentId: 'person', offsetM: [0.3, 0.4, 0.9] },
  { id: 'atom', parentId: 'finger', offsetM: [1e-10, 0, 0] },
  { id: 'nucleus', parentId: 'atom', offsetM: [0, 0, 0] },
  { id: 'proton', parentId: 'nucleus', offsetM: [1e-15, 0, 0] },
  { id: 'proton2', parentId: 'nucleus', offsetM: [-1e-15, 0, 0] },
]);

describe('FrameTree', () => {
  it('finds the lowest common ancestor', () => {
    expect(tree.lowestCommonAncestor('proton', 'proton2')).toBe('nucleus');
    expect(tree.lowestCommonAncestor('proton', 'planet')).toBe('planet');
    expect(tree.lowestCommonAncestor('galaxy', 'galaxy')).toBe('galaxy');
  });

  it('keeps femtometre precision deep inside a galaxy-scale tree', () => {
    // Through the root this would be swamped by 1e24 m offsets; via the LCA it is exact.
    const v = tree.vectorBetween('proton2', 'proton');
    expect(v[0]).toBe(2e-15);
    expect(v[1]).toBe(0);
  });

  it('sums offsets across levels', () => {
    const v = tree.vectorBetween('planet', 'finger');
    expect(v).toEqual([0.3, 0.4, 6.371e6 + 0.9]);
  });

  it('rejects a second root and non-finite offsets', () => {
    expect(
      () =>
        new FrameTree([
          { id: 'a', parentId: null, offsetM: [0, 0, 0] },
          { id: 'b', parentId: null, offsetM: [0, 0, 0] },
        ]),
    ).toThrow();
    expect(() => new FrameTree([{ id: 'a', parentId: null, offsetM: [Number.NaN, 0, 0] }])).toThrow();
  });

  it('rejects unknown parents and cycles', () => {
    expect(
      () =>
        new FrameTree([
          { id: 'root', parentId: null, offsetM: [0, 0, 0] },
          { id: 'a', parentId: 'missing', offsetM: [0, 0, 0] },
        ]),
    ).toThrow();
    expect(
      () =>
        new FrameTree([
          { id: 'root', parentId: null, offsetM: [0, 0, 0] },
          { id: 'a', parentId: 'b', offsetM: [0, 0, 0] },
          { id: 'b', parentId: 'a', offsetM: [0, 0, 0] },
        ]),
    ).toThrow();
  });
});
