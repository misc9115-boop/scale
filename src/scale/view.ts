import { LOG_WIDTH_MAX, LOG_WIDTH_MIN } from './constants';

/**
 * The view is described by L = log10(width of the field of view at the focus, in metres).
 * Rendering works in "view units": 1 view unit = 10^L metres, so whatever is on screen
 * always has coordinates of order 1 and float32 on the GPU keeps full precision.
 */

/** Clamps to the zoom range. Not-a-number is a programming error and is rejected. */
export function clampLogWidth(logWidth: number): number {
  if (Number.isNaN(logWidth)) throw new Error('logWidth is NaN');
  return Math.min(LOG_WIDTH_MAX, Math.max(LOG_WIDTH_MIN, logWidth));
}

export function metresToView(metres: number, logWidth: number): number {
  return metres * 10 ** -logWidth;
}

/** On-screen size in CSS pixels of a length lying in the focus plane. */
export function metresToPixels(metres: number, logWidth: number, viewportWidthPx: number): number {
  return metresToView(metres, logWidth) * viewportWidthPx;
}

/**
 * Opacity of an object from its on-screen diameter (D-126): it fades in between 2 and
 * 6 pixels and fades out once it is much larger than the screen. Its size is never altered.
 */
export function opacityForPixelSize(diameterPx: number, viewportWidthPx: number): number {
  const fadeInStart = 2;
  const fadeInEnd = 6;
  const fadeOutStart = 40 * viewportWidthPx;
  const fadeOutEnd = 200 * viewportWidthPx;
  if (!(diameterPx > fadeInStart) || diameterPx >= fadeOutEnd) return 0; // also rejects NaN
  if (diameterPx < fadeInEnd) return smoothstep((diameterPx - fadeInStart) / (fadeInEnd - fadeInStart));
  if (diameterPx > fadeOutStart) {
    const t = Math.log(diameterPx / fadeOutStart) / Math.log(fadeOutEnd / fadeOutStart);
    return 1 - smoothstep(t);
  }
  return 1;
}

export function smoothstep(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}
