import { describe, expect, it } from 'vitest';
import { panZoomPath } from '../../src/scale/panzoom';

describe('panZoomPath (van Wijk and Nuij 2003)', () => {
  it('starts and ends at the given widths and covers the full distance', () => {
    for (const [a, b, d] of [
      [7, 8.67, 7.8e11],
      [0.75, 22.8, 2.2e22],
      [-34.27, 27.47, 4.4e26],
      [27.47, -34.27, 1e-30],
      [3, 3, 5e3],
    ] as const) {
      const p = panZoomPath(a, b, d);
      expect(p.logWidthAt(0)).toBe(a);
      expect(p.logWidthAt(p.S)).toBe(b);
      expect(p.fractionAt(0)).toBe(0);
      expect(p.fractionAt(p.S)).toBe(1);
      // Continuous at the ends: the closed form agrees with the end values.
      expect(p.logWidthAt(p.S * (1 - 1e-9))).toBeCloseTo(b, 4);
      expect(p.fractionAt(p.S * (1 - 1e-9))).toBeCloseTo(1, 4);
      expect(p.fractionAt(p.S * 1e-9)).toBeCloseTo(0, 4);
    }
  });

  it('moves forward and zooms out to see both ends on the way', () => {
    const p = panZoomPath(7, 7, 1e10); // 1,000 widths apart at the same zoom
    let prev = 0;
    let widest = -Infinity;
    for (let i = 1; i <= 1000; i += 1) {
      const s = (p.S * i) / 1000;
      const f = p.fractionAt(s);
      expect(f).toBeGreaterThanOrEqual(prev);
      prev = f;
      widest = Math.max(widest, p.logWidthAt(s));
    }
    expect(widest).toBeGreaterThan(10); // out past the 1e10 m separation
  });

  it('keeps the on-screen speed even (van Wijk: constant in its metric)', () => {
    const p = panZoomPath(0, 0, 1e6);
    const n = 2000;
    let worst = 0;
    for (let i = 0; i < n; i += 1) {
      const s0 = (p.S * i) / n;
      const s1 = (p.S * (i + 1)) / n;
      const w = 10 ** p.logWidthAt(s1);
      const pan = (Math.abs(p.fractionAt(s1) - p.fractionAt(s0)) * 1e6) / w;
      worst = Math.max(worst, pan);
    }
    // Each step of S/n moves the view by about ρ·S/n widths or less.
    expect(worst).toBeLessThan((Math.SQRT2 * p.S * 1.05) / n);
  });

  it('keeps the distance left accurate in view widths right up to the end', () => {
    // Andromeda (about 2.4e22 m away) down to the Planck length: the error in the
    // remaining distance, measured in view widths, must stay tiny on every step.
    for (const [a, b, D] of [
      [22.8, -34.27, 2.4e22],
      [22.8, -6.5, 2.4e22],
      [-34.27, 22.8, 2.4e22],
    ] as const) {
      const p = panZoomPath(a, b, D);
      const n = 4000;
      for (let i = n / 2; i < n; i += 1) {
        const s = (p.S * i) / n;
        const left = (1 - p.fractionAt(s)) * D; // metres still to go
        const width = 10 ** p.logWidthAt(s);
        // Monotonic and never more than the start-to-end distance.
        expect(left).toBeGreaterThanOrEqual(0);
        // Compare with the next step: the distance left must shrink smoothly, by much
        // less than a view width per step.
        const s2 = (p.S * (i + 1)) / n;
        const left2 = (1 - p.fractionAt(s2)) * D;
        expect((left - left2) / width).toBeLessThan(0.05);
        expect(left2).toBeLessThanOrEqual(left);
      }
    }
  });

  it('is a plain zoom when there is no distance to cover', () => {
    const p = panZoomPath(2, 5, 0);
    expect(p.equivalentDecades).toBe(3);
    expect(p.logWidthAt(p.S / 2)).toBeCloseTo(3.5, 12);
    expect(p.fractionAt(p.S / 2)).toBeCloseTo(0.5, 12);
  });

  it('rejects bad input', () => {
    expect(() => panZoomPath(Number.NaN, 1, 1)).toThrow();
    expect(() => panZoomPath(1, 1, -1)).toThrow();
  });
});
