import { describe, expect, it } from 'vitest';
import { assertValidStops, framedLogWidth, FRAMING_FRACTION, pathFocus, positionFromFocusM } from '../../src/scale/focus';
import { FrameTree } from '../../src/scale/frames';

const tree = new FrameTree([
  { id: 'universe', parentId: null, offsetM: [0, 0, 0] },
  { id: 'milky-way', parentId: 'universe', offsetM: [-8e21, -6e21, 0] },
  { id: 'earth', parentId: 'milky-way', offsetM: [2.6e20, 0, 0] },
  { id: 'person', parentId: 'earth', offsetM: [0, 0, 6.371e6] },
  { id: 'andromeda', parentId: 'universe', offsetM: [1.6e22, 1.5e22, 0] },
  { id: 'planet', parentId: 'andromeda', offsetM: [3e20, 1e19, 0] },
  { id: 'moon', parentId: 'planet', offsetM: [3.844e8, 0, 0] },
]);
const stops = [
  { id: 'person', sizeM: 1.7 },
  { id: 'earth', sizeM: 1.2742e7 },
];

describe('positionFromFocusM', () => {
  it('is exact for a side trip in another galaxy (review finding: no cancellation)', () => {
    const focus = pathFocus(stops, 0);
    const m = positionFromFocusM(tree, focus, 'planet', 1, 'moon');
    expect(m).toEqual([3.844e8, 0, 0]);
  });

  it('puts the anchor at the origin on the path', () => {
    const focus = pathFocus(stops, 0);
    expect(positionFromFocusM(tree, focus, null, 0, 'person')).toEqual([0, 0, 0]);
  });

  it('moves the focus part way towards the next stop while gliding', () => {
    const focus = pathFocus(stops, 4);
    const m = positionFromFocusM(tree, focus, null, 0, 'earth');
    expect(m[2]).toBeLessThan(0);
    expect(m[2]).toBeGreaterThan(-6.371e6);
  });
});

describe('assertValidStops', () => {
  it('rejects zero, negative, non-finite and unsorted sizes', () => {
    expect(() => assertValidStops([{ id: 'a', sizeM: 0 }])).toThrow();
    expect(() => assertValidStops([{ id: 'a', sizeM: Number.NaN }])).toThrow();
    expect(() => assertValidStops([{ id: 'a', sizeM: 2 }, { id: 'b', sizeM: 1 }])).toThrow();
    expect(() => assertValidStops(stops)).not.toThrow();
  });
});

describe('guards', () => {
  it('rejects a NaN override weight instead of collapsing the scene', () => {
    expect(() => positionFromFocusM(tree, pathFocus(stops, 0), 'planet', Number.NaN, 'moon')).toThrow();
  });
  it('rejects a NaN log width', () => {
    expect(() => pathFocus(stops, Number.NaN)).toThrow();
  });
  it('frames sizes at the framing fraction', () => {
    expect(10 ** framedLogWidth(1.7) * FRAMING_FRACTION).toBeCloseTo(1.7, 12);
    expect(() => framedLogWidth(0)).toThrow();
  });
});
