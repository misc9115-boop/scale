import { describe, expect, it } from 'vitest';
import { AU_M, LIGHT_YEAR_M, PARSEC_M } from '../../src/scale/constants';
import { formatHuman, formatParsecs, formatScientific, niceScaleBarLength } from '../../src/scale/units';

describe('constants', () => {
  it('uses the exact IAU definitions', () => {
    expect(AU_M).toBe(149597870700);
    expect(LIGHT_YEAR_M).toBe(299792458 * 365.25 * 86400);
    expect(PARSEC_M / AU_M).toBeCloseTo(206264.806247, 5);
  });
});

describe('formatScientific', () => {
  it('formats the Planck length', () => {
    expect(formatScientific(1.616255e-35)).toBe('1.6 × 10⁻³⁵ m');
  });
  it('carries a rounded mantissa of 10 into the exponent', () => {
    expect(formatScientific(9.96e5)).toBe('1 × 10⁶ m');
  });
  it('omits the power of ten for values between 1 and 10', () => {
    expect(formatScientific(1.7)).toBe('1.7 m');
  });
});

describe('formatHuman', () => {
  it('uses SI prefixes for small lengths', () => {
    expect(formatHuman(1.7e-6).text).toBe('1.7 µm');
    expect(formatHuman(8.4e-16).text).toBe('840 am');
    expect(formatHuman(1.6e-35).text).toBe('1.6 × 10⁻³⁵ m');
  });
  it('uses kilometres up to 10 million km', () => {
    expect(formatHuman(1.2742e7).text).toBe('12,700 km');
    expect(formatHuman(1.39e9).text).toBe('1,390,000 km');
  });
  it('moves up a band at the astronomical boundaries too', () => {
    const LY = LIGHT_YEAR_M;
    expect(formatHuman(999_999.9 * LY).text).toBe('1 million ly');
    expect(formatHuman(999.9e6 * LY).text).toBe('1 billion ly');
    expect(formatParsecs(999.9 * PARSEC_M)).toBe('1 kpc');
  });
  it('moves up a prefix instead of showing 1,000', () => {
    expect(formatHuman(999.9).text).toBe('1 km');
    expect(formatHuman(9.9996e-7).text).toBe('1 µm');
  });
  it('shows a dash for invalid lengths instead of hiding them as zero', () => {
    expect(formatHuman(-1).text).toBe('—');
    expect(formatHuman(Number.NaN).text).toBe('—');
    expect(formatScientific(0)).toBe('—');
  });
  it('uses au, then light-years at astronomical scales', () => {
    expect(formatHuman(AU_M).text).toBe('1 au');
    expect(formatHuman(4.0e16).text).toBe('4.23 ly');
    expect(formatHuman(9.5e20).text).toBe('100,000 ly');
    expect(formatHuman(8.8e26).text).toBe('93 billion ly');
  });
  it('gives parsecs as an alternative', () => {
    expect(formatParsecs(PARSEC_M * 8275)).toBe('8.28 kpc');
  });
});

describe('niceScaleBarLength', () => {
  it('picks 1, 2 or 5 times a power of ten', () => {
    expect(niceScaleBarLength(0.3)).toBeCloseTo(0.2);
    expect(niceScaleBarLength(7e-12)).toBeCloseTo(5e-12, 20);
    expect(niceScaleBarLength(1)).toBe(1);
  });
});
