/**
 * Combined zoom and pan flight (D-127): the camera zooms out far enough to see both the
 * start and the target, moves across, and zooms in, so the view never jumps.
 *
 * The path is the "optimal" pan-zoom path of J. J. van Wijk and W. A. A. Nuij, "Smooth and
 * efficient zooming and panning", IEEE Symposium on Information Visualization (InfoVis),
 * 2003, the same method as d3-interpolate's interpolateZoom. The trade-off parameter ρ is
 * √2, d3's default (I-032).
 *
 * All lengths are normalised by the start width, and the hyperbolic terms are evaluated
 * in log form, so the 62 decades between the Planck length and the observable universe
 * neither overflow nor cancel.
 */

export const PAN_ZOOM_RHO = Math.SQRT2;

export interface PanZoomPath {
  /** Path length in van Wijk's units. */
  readonly S: number;
  /** Log10 view width at path parameter s in [0, S]. */
  logWidthAt(s: number): number;
  /** Fraction of the distance covered at path parameter s, in [0, 1]. */
  fractionAt(s: number): number;
  /** Decades of zoom the path is worth, to set its duration like a plain zoom flight. */
  readonly equivalentDecades: number;
}

const LN10 = Math.LN10;

/** ln(cosh x) without overflow. */
function lnCosh(x: number): number {
  const a = Math.abs(x);
  return a < 20 ? Math.log(Math.cosh(a)) : a - Math.LN2 + Math.log1p(Math.exp(-2 * a));
}

/** ln(sinh x) for x > 0 without overflow. */
function lnSinh(x: number): number {
  return x < 20 ? Math.log(Math.sinh(x)) : x - Math.LN2 + Math.log1p(-Math.exp(-2 * x));
}

/**
 * Path from a view of width 10^fromLog to one of width 10^toLog whose centre lies
 * distanceM metres away.
 */
export function panZoomPath(fromLog: number, toLog: number, distanceM: number): PanZoomPath {
  if (![fromLog, toLog, distanceM].every(Number.isFinite) || distanceM < 0) {
    throw new Error(`Invalid pan-zoom input: ${fromLog}, ${toLog}, ${distanceM}`);
  }
  const rho = PAN_ZOOM_RHO;
  const rho2 = rho * rho;
  const lnW = (toLog - fromLog) * LN10; // ln(w1 / w0)
  const d = distanceM / 10 ** fromLog; // distance in start widths
  const minWidth = Math.min(1, Math.exp(lnW));

  if (!(d > 1e-9 * minWidth)) {
    // No real distance to cover: a plain zoom, linear in log width.
    const S = Math.abs(lnW) / rho;
    return {
      S,
      equivalentDecades: Math.abs(toLog - fromLog),
      logWidthAt: (s) => (S === 0 ? toLog : fromLog + (toLog - fromLog) * clamp01(s / S)),
      fractionAt: (s) => (S === 0 ? 1 : clamp01(s / S)),
    };
  }

  const W = Math.exp(lnW);
  const b0 = (W * W - 1 + rho2 * rho2 * d * d) / (2 * rho2 * d);
  const b1 = (W * W - 1 - rho2 * rho2 * d * d) / (2 * W * rho2 * d);
  const r0 = -Math.asinh(b0);
  const r1 = -Math.asinh(b1);
  const S = (r1 - r0) / rho;
  const lnCoshR0 = lnCosh(r0);
  const lnCoshR1 = lnCosh(r1);
  const lnRho2D = Math.log(rho2 * d);
  return {
    S,
    equivalentDecades: (S * rho) / LN10,
    logWidthAt: (s) => {
      if (s >= S) return toLog;
      if (s <= 0) return fromLog;
      return fromLog + (lnCoshR0 - lnCosh(rho * s + r0)) / LN10;
    },
    fractionAt: (s) => {
      if (s >= S) return 1;
      if (s <= 0) return 0;
      // u(s)/u1 = sinh(ρs) / (ρ² d cosh(ρs + r0)): the cancellation-free form of
      // van Wijk and Nuij's cosh(r0)·tanh(ρs + r0) − sinh(r0).
      const x = rho * s + r0;
      const lnF = lnSinh(rho * s) - lnRho2D - lnCosh(x);
      if (lnF < -Math.LN2) return clamp01(Math.exp(lnF));
      // Past halfway, compute what is left instead: the log terms are large here, and an
      // error of 1e-14 in f times a galaxy-scale distance would shake the view. With
      // r1 − x = ρ(S − s):  1 − f = cosh(r0)·sinh(r1 − x) / (ρ² d cosh(r1) cosh(x)).
      const rest = r1 - x;
      if (!(rest > 0)) return 1;
      return clamp01(1 - Math.exp(lnCoshR0 + lnSinh(rest) - lnRho2D - lnCoshR1 - lnCosh(x)));
    },
  };
}

function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}
