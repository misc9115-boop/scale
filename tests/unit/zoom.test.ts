import { describe, expect, it } from 'vitest';
import { FRAMING_FRACTION, LOG_WIDTH_MAX, LOG_WIDTH_MIN, PLANCK_LENGTH_M } from '../../src/scale/constants';
import { pathFocus } from '../../src/scale/focus';
import { clampLogWidth, opacityForPixelSize } from '../../src/scale/view';
import { ZoomController } from '../../src/scale/zoom';

const framed = (sizeM: number) => Math.log10(sizeM / FRAMING_FRACTION);
const PERSON = framed(1.7);
const QUARK_LIMIT = framed(4.3e-19); // provisional upper limit, see the dataset

/** Runs autoplay to the end of the range, returning total seconds and seconds inside [lo, hi]. */
function runTour(z: ZoomController, dir: 'in' | 'out', lo = -Infinity, hi = Infinity) {
  const dt = 0.02;
  let t = 0;
  let inside = 0;
  z.startAutoplay(dir);
  while (z.autoplay && t < 1000) {
    z.update(dt);
    t += dt;
    if (z.logWidth >= lo && z.logWidth <= hi) inside += dt;
  }
  return { t, inside };
}

describe('autoplay timing (D-129)', () => {
  it('outward from a person takes about 3 minutes', () => {
    const { t } = runTour(new ZoomController(PERSON), 'out');
    expect(t).toBeGreaterThan(171);
    expect(t).toBeLessThan(189);
  });

  it('inward takes about 3 min 50 s, of which the unknown gap is about 1 min 50 s', () => {
    const { t, inside } = runTour(new ZoomController(PERSON), 'in', framed(PLANCK_LENGTH_M), QUARK_LIMIT);
    expect(t).toBeGreaterThan(0.97 * 230);
    expect(t).toBeLessThan(1.03 * 230);
    expect(inside).toBeGreaterThan(0.95 * 110);
    expect(inside).toBeLessThan(1.05 * 110);
  });

  it('eases near key objects, so passing one takes longer', () => {
    const plain = new ZoomController(-2);
    const keyed = new ZoomController(-2);
    keyed.setKeySizes([FRAMING_FRACTION * 10 ** 0]); // a key object framed at L = 0
    const a = runTour(plain, 'out', -1, 1).inside;
    const b = runTour(keyed, 'out', -1, 1).inside;
    expect(b).toBeGreaterThan(a * 1.15);
  });

  it('does not ease far from any key object (the gap is never sped up or slowed)', () => {
    const z = new ZoomController(0);
    z.setKeySizes([1.7e-15, 1.7]);
    expect(z.easingFactor(-25)).toBe(1);
  });
});

describe('ZoomController', () => {
  it('clamps to the full range', () => {
    const z = new ZoomController(0);
    z.zoomBy(1000);
    expect(z.logWidth).toBe(LOG_WIDTH_MAX);
    z.zoomBy(-1000);
    expect(z.logWidth).toBe(LOG_WIDTH_MIN);
  });

  it('frames the Planck length and the observable universe at the two ends', () => {
    expect(LOG_WIDTH_MIN).toBeCloseTo(framed(PLANCK_LENGTH_M), 12);
    expect(LOG_WIDTH_MAX).toBeCloseTo(framed(8.8e26), 12);
  });

  it('ignores non-finite and negative input', () => {
    const z = new ZoomController(0);
    z.zoomBy(Number.NaN);
    z.setSpeed(Number.NaN);
    z.flyTo(Number.POSITIVE_INFINITY);
    z.startAutoplay('out');
    z.update(Number.NaN);
    z.update(-5);
    expect(z.logWidth).toBe(0);
    expect(z.speed).toBe(1);
    expect(() => clampLogWidth(Number.NaN)).toThrow();
  });

  it('ignores invalid key sizes', () => {
    const z = new ZoomController(0);
    z.setKeySizes([-1, 0, Number.NaN, FRAMING_FRACTION]);
    // easingFactor takes log10 of the size of an object framed at the current width.
    expect(z.easingFactor(Math.log10(FRAMING_FRACTION))).toBeCloseTo(0.5, 6);
  });

  it('flies to a target and finishes there', () => {
    const z = new ZoomController(0);
    z.flyTo(20);
    for (let i = 0; i < 200; i += 1) z.update(0.05);
    expect(z.flight).toBeNull();
    expect(z.logWidth).toBeCloseTo(20, 10);
  });

  it('jumps without a flight in reduced-motion mode (D-127)', () => {
    const z = new ZoomController(0);
    z.jumpTo(20);
    expect(z.flight).toBeNull();
    expect(z.logWidth).toBe(20);
  });

  it('applies the speed setting within its limits', () => {
    const z = new ZoomController(0);
    z.setSpeed(100);
    expect(z.speed).toBe(4);
  });
});

describe('pathFocus', () => {
  const stops = [
    { id: 'person', sizeM: 1.7 },
    { id: 'earth', sizeM: 1.2742e7 },
  ];
  it('holds the focus on the smallest stop below it', () => {
    expect(pathFocus(stops, -5)).toEqual({ anchorId: 'person', towardId: null, weight: 0 });
  });
  it('glides between stops', () => {
    const f = pathFocus(stops, 4);
    expect(f.towardId).toBe('earth');
    expect(f.weight).toBeGreaterThan(0);
    expect(f.weight).toBeLessThan(1);
  });
  it('holds on the largest stop beyond it', () => {
    expect(pathFocus(stops, 20).anchorId).toBe('earth');
  });
});

describe('opacityForPixelSize (D-126)', () => {
  it('hides objects below 2 pixels, fades in by 6, and hides NaN', () => {
    expect(opacityForPixelSize(1, 1000)).toBe(0);
    expect(opacityForPixelSize(6, 1000)).toBe(1);
    expect(opacityForPixelSize(Number.NaN, 1000)).toBe(0);
  });
  it('fades out objects much larger than the screen', () => {
    expect(opacityForPixelSize(1000 * 1000, 1000)).toBe(0);
    expect(opacityForPixelSize(1000 * 100, 1000)).toBeGreaterThan(0);
  });
});
