/**
 * Physical and astronomical constants used by the scale engine.
 * Exact values are definitions; measured values carry their source.
 */

/** Planck length, CODATA 2018 recommended value (relative standard uncertainty 1.1e-5). */
export const PLANCK_LENGTH_M = 1.616255e-35;

/**
 * Diameter of the observable universe (comoving), about 8.8e26 m.
 * Model-derived from the Planck 2018 ΛCDM parameters (D-122). The sourced value
 * lives in the object dataset; this constant only sets the end of the zoom range.
 */
export const OBSERVABLE_UNIVERSE_DIAMETER_M = 8.8e26;

/** Astronomical unit, exact by IAU 2012 Resolution B2. */
export const AU_M = 149_597_870_700;

/** Light-year: c × one Julian year (365.25 × 86 400 s), exact by IAU definition. */
export const LIGHT_YEAR_M = 9_460_730_472_580_800;

/** Parsec: 648 000/π au, exact by IAU 2015 Resolution B2. */
export const PARSEC_M = (648_000 / Math.PI) * AU_M;

/** log10 of the narrowest field of view: a little below the Planck length. */
export const LOG_WIDTH_MIN = Math.log10(PLANCK_LENGTH_M) - 0.5;

/** log10 of the widest field of view: a little beyond the observable universe. */
export const LOG_WIDTH_MAX = Math.log10(OBSERVABLE_UNIVERSE_DIAMETER_M) + 0.3;

/**
 * Base zoom rate in orders of magnitude per second (D-125, D-129).
 * At 0.15 decades per second the outward path from a person (~1.7 m) to the
 * observable universe takes about 3 minutes, and the inward path to the Planck
 * length about 3 minutes 50 seconds, before easing.
 */
export const BASE_ZOOM_RATE_DECADES_PER_S = 0.15;
