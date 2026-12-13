import { describe, expect, it } from 'vitest';
import { Runtime } from '../../src/engine/runtime';
import { World } from '../../src/engine/world';
import { positionFromFocusM } from '../../src/scale/focus';
import { PLACEHOLDER_SCENE } from '../../src/scene/placeholders';

const DT = 1 / 60;
const newRuntime = (reduced = false) => new Runtime(new World(PLACEHOLDER_SCENE), reduced);

/** Distance between two positions, in view widths at the current zoom. */
function shiftInWidths(r: Runtime, a: number[], b: number[]): number {
  return Math.hypot(...a.map((v, i) => v - (b[i] ?? 0))) / 10 ** r.logWidth;
}

/**
 * Run until the runtime stops flying, and return the largest frame-to-frame movement of
 * the watched object, in view widths of the later frame. It must stay well under one
 * width: a larger step looks like a jump.
 */
function flyAndMeasure(r: Runtime, watch: string, maxS = 10): number {
  let worst = 0;
  let prev = r.positionM(watch);
  for (let t = 0; t < maxS && r.snapshot().flying; t += DT) {
    r.tick(DT);
    const now = r.positionM(watch);
    worst = Math.max(worst, shiftInWidths(r, now, prev));
    prev = now;
  }
  expect(r.snapshot().flying).toBe(false);
  return worst;
}

const settle = (r: Runtime) => {
  for (let t = 0; t < 10; t += DT) r.tick(DT);
};

describe('runtime flights (D-127, I-032)', () => {
  it('flies to a side trip and lands exactly on it, without jumps', () => {
    const r = newRuntime();
    r.flyToObject('earth');
    settle(r);
    r.flyToObject('moon');
    expect(flyAndMeasure(r, 'moon')).toBeLessThan(0.3);
    expect(r.overrideId).toBe('moon');
    expect(r.positionM('moon')).toEqual([0, 0, 0]);
  });

  it('flies from one side trip to another without resetting to the path', () => {
    const r = newRuntime();
    r.flyToObject('moon');
    settle(r);
    const before = r.positionM('moon');
    r.flyToObject('jupiter');
    // Tapping alone must not move anything.
    expect(r.positionM('moon')).toEqual(before);
    expect(flyAndMeasure(r, 'moon')).toBeLessThan(0.3);
    expect(r.overrideId).toBe('jupiter');
    expect(r.positionM('jupiter')).toEqual([0, 0, 0]);
  });

  it('stops where it is when the person zooms during a flight', () => {
    const r = newRuntime();
    r.flyToObject('andromeda');
    for (let t = 0; t < 1; t += DT) r.tick(DT);
    const before = r.positionM('person');
    r.zoomBy(0.1);
    r.tick(DT);
    expect(r.snapshot().flying).toBe(false);
    expect(r.snapshot().offPath).toBe(true);
    // The focus stays put: only the zoom changed.
    expect(shiftInWidths(r, r.positionM('person'), before)).toBeLessThan(1e-9);
  });

  it('flies back to the path, also after an interrupted flight', () => {
    const r = newRuntime();
    r.flyToObject('andromeda');
    for (let t = 0; t < 1; t += DT) r.tick(DT);
    r.zoomBy(0.1);
    const L = r.logWidth;
    r.returnToPath();
    expect(flyAndMeasure(r, 'person')).toBeLessThan(0.3);
    expect(r.snapshot().offPath).toBe(false);
    expect(r.logWidth).toBe(L);
    expect(r.positionM('moon')).toEqual(positionFromFocusM(r.world.tree, r.focus, null, 0, 'moon'));
  });

  it('returns to the path before a tour starts', () => {
    const r = newRuntime();
    r.flyToObject('moon');
    settle(r);
    r.startTour('out');
    expect(r.snapshot().autoplay).toBe('out');
    flyAndMeasure(r, 'moon');
    expect(r.snapshot().offPath).toBe(false);
    expect(r.zoom.autoplay).toBe('out');
  });

  it('flies between path stops as a plain zoom', () => {
    const r = newRuntime();
    r.flyToObject('earth');
    expect(r.zoom.flight).not.toBeNull();
    settle(r);
    expect(r.positionM('person')).toEqual(positionFromFocusM(r.world.tree, r.focus, null, 0, 'person'));
  });

  it('cuts instead of flying with reduced motion', () => {
    const q = newRuntime(true);
    q.flyToObject('moon');
    expect(q.overrideId).toBe('moon');
    expect(q.positionM('moon')).toEqual([0, 0, 0]);
    expect(q.snapshot().flying).toBe(false);
    const cuts = q.snapshot().cutCount;
    q.returnToPath();
    expect(q.snapshot().offPath).toBe(false);
    expect(q.snapshot().cutCount).toBe(cuts + 1);
  });

  it('finishes a flight at once when reduced motion is switched on', () => {
    const r = newRuntime();
    r.flyToObject('moon');
    r.tick(DT);
    r.setReducedMotion(true);
    expect(r.snapshot().flying).toBe(false);
    expect(r.positionM('moon')).toEqual([0, 0, 0]);
  });
});

describe('runtime flight edge cases (I-032)', () => {
  it('lets a tour asked for during the flight home start on arrival', () => {
    const r = newRuntime();
    r.flyToObject('moon');
    settle(r);
    r.returnToPath();
    r.tick(DT);
    r.startTour('in');
    flyAndMeasure(r, 'moon');
    expect(r.zoom.autoplay).toBe('in');
    expect(r.snapshot().offPath).toBe(false);
  });

  it('flies on to a path stop tapped during the flight home', () => {
    const r = newRuntime();
    r.flyToObject('moon');
    settle(r);
    r.returnToPath();
    for (let t = 0; t < 0.5; t += DT) r.tick(DT);
    r.flyToObject('earth');
    expect(flyAndMeasure(r, 'earth')).toBeLessThan(0.3);
    expect(r.snapshot().offPath).toBe(false);
    expect(r.positionM('moon')).toEqual(positionFromFocusM(r.world.tree, r.focus, null, 0, 'moon'));
  });
});

describe('runtime snapshots', () => {
  it('sends none while nothing changes, and one when something does', () => {
    const r = newRuntime();
    let count = 0;
    r.subscribe(() => (count += 1));
    for (let t = 0; t < 1; t += DT) r.tick(DT);
    const idle = count;
    for (let t = 0; t < 1; t += DT) r.tick(DT);
    expect(count).toBe(idle);
    r.zoomBy(0.5);
    expect(count).toBe(idle + 1);
  });
});

describe('runtime long flights and small cases (I-032)', () => {
  it('flies 50 decades, from Andromeda to the Planck length, without a jump', () => {
    const r = newRuntime(true);
    r.flyToObject('andromeda');
    r.setReducedMotion(false);
    r.flyToObject('planck-length');
    expect(flyAndMeasure(r, 'planck-length')).toBeLessThan(0.3);
    expect(r.snapshot().offPath).toBe(false);
  });

  it('flies from a side trip down to the water molecule without a jump', () => {
    for (const to of ['virus', 'water']) {
      const r = newRuntime(true);
      r.flyToObject('andromeda');
      r.setReducedMotion(false);
      r.flyToObject(to);
      expect(flyAndMeasure(r, to)).toBeLessThan(0.3);
      expect(r.positionM(to)).toEqual([0, 0, 0]);
    }
  });

  it('never names a path object as the side trip', () => {
    const r = newRuntime();
    r.flyToObject('jupiter');
    r.zoomBy(0.1);
    const id = r.overrideId;
    if (id !== null) expect(r.world.get(id).role).toBe('side-trip');
    expect(r.snapshot().offPath).toBe(true);
  });

  it('finishes a plain zoom flight at once when reduced motion is switched on', () => {
    const r = newRuntime();
    r.flyToObject('earth');
    r.tick(DT);
    r.setReducedMotion(true);
    expect(r.snapshot().flying).toBe(false);
  });

  it('does nothing when the side trip on screen is tapped again', () => {
    const r = newRuntime();
    r.flyToObject('moon');
    settle(r);
    r.flyToObject('moon');
    expect(r.snapshot().flying).toBe(false);
  });
});
