import { AU_M, LIGHT_YEAR_M, PARSEC_M } from './constants';

/** Unit choices follow D-036: SI with prefixes, plus au, light-years and parsecs. */

const SI_PREFIXES: ReadonlyArray<{ exp: number; symbol: string }> = [
  { exp: -30, symbol: 'q' },
  { exp: -27, symbol: 'r' },
  { exp: -24, symbol: 'y' },
  { exp: -21, symbol: 'z' },
  { exp: -18, symbol: 'a' },
  { exp: -15, symbol: 'f' },
  { exp: -12, symbol: 'p' },
  { exp: -9, symbol: 'n' },
  { exp: -6, symbol: 'µ' },
  { exp: -3, symbol: 'm' },
  { exp: 0, symbol: '' },
  { exp: 3, symbol: 'k' },
];

const SUPERSCRIPT: Record<string, string> = {
  '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
};

export function superscript(n: number): string {
  return String(n)
    .split('')
    .map((c) => SUPERSCRIPT[c] ?? c)
    .join('');
}

/** Round to a number of significant figures, returning a plain string. */
export function toSignificant(value: number, sig: number): string {
  if (value === 0) return '0';
  const rounded = Number(value.toPrecision(sig));
  // Avoid exponent notation for the mantissa range we use (0.001 to 999 999).
  return rounded.toLocaleString('en-US', { maximumSignificantDigits: sig, useGrouping: true });
}

/** Scientific notation such as "1.6 × 10⁻³⁵ m". */
export function formatScientific(metres: number, sig = 2): string {
  if (!(metres > 0) || !Number.isFinite(metres)) return '—';
  let exp = Math.floor(Math.log10(metres));
  let mantissa = metres / 10 ** exp;
  // Rounding can carry the mantissa to 10 (e.g. 9.96 → 10).
  if (Number(mantissa.toPrecision(sig)) >= 10) {
    exp += 1;
    mantissa /= 10;
  }
  const m = toSignificant(mantissa, sig);
  if (exp === 0) return `${m} m`;
  return `${m} × 10${superscript(exp)} m`;
}

export interface HumanLength {
  value: string;
  unit: string;
  text: string;
}

/**
 * A readable length: SI prefixes from quectometres to kilometres, then au,
 * light-years, and parsec multiples for the largest scales.
 */
export function formatHuman(metres: number, sig = 3): HumanLength {
  const make = (v: number, unit: string): HumanLength => {
    const value = toSignificant(v, sig);
    return { value, unit, text: `${value} ${unit}` };
  };
  if (!(metres > 0) || !Number.isFinite(metres)) return { value: '—', unit: '', text: '—' };

  if (metres < 1e-30) {
    // Below the smallest SI prefix: scientific notation is clearer.
    return { value: formatScientific(metres, sig).replace(/ m$/, ''), unit: 'm', text: formatScientific(metres, sig) };
  }
  if (metres < 1e10) {
    // Kilometres continue up to 10 million km (Sun, Moon's orbit); then au.
    let index = 0;
    SI_PREFIXES.forEach((prefix, i) => {
      if (metres >= 10 ** prefix.exp) index = i;
    });
    let chosen = SI_PREFIXES[index] as { exp: number; symbol: string };
    // Rounding can reach 1000 (999.9 m → "1,000 m"): move up a prefix instead.
    const next = SI_PREFIXES[index + 1];
    if (next && chosen.exp < 3 && Number((metres / 10 ** chosen.exp).toPrecision(sig)) >= 1000) chosen = next;
    return make(metres / 10 ** chosen.exp, `${chosen.symbol}m`);
  }
  if (metres < 0.1 * LIGHT_YEAR_M) return make(metres / AU_M, 'au');
  // Choose the band from the rounded value, so 999,999.9 ly reads "1 million ly",
  // not "1,000,000 ly".
  const ly = Number((metres / LIGHT_YEAR_M).toPrecision(sig));
  if (ly < 1e6) return make(metres / LIGHT_YEAR_M, 'ly');
  if (ly < 1e9) return make(metres / (1e6 * LIGHT_YEAR_M), 'million ly');
  return make(metres / (1e9 * LIGHT_YEAR_M), 'billion ly');
}

/** Parsec equivalent, shown alongside light-years at astronomical scales (D-036). */
export function formatParsecs(metres: number, sig = 3): string {
  const pc = Number((metres / PARSEC_M).toPrecision(sig));
  const exact = metres / PARSEC_M;
  if (pc >= 1e6) return `${toSignificant(exact / 1e6, sig)} Mpc`;
  if (pc >= 1e3) return `${toSignificant(exact / 1e3, sig)} kpc`;
  return `${toSignificant(exact, sig)} pc`;
}

/** A "nice" scale-bar length (1, 2 or 5 × 10ⁿ m) no longer than maxMetres. */
export function niceScaleBarLength(maxMetres: number): number {
  const exp = Math.floor(Math.log10(maxMetres));
  const base = 10 ** exp;
  for (const step of [5, 2, 1]) {
    if (step * base <= maxMetres) return step * base;
  }
  return base;
}
