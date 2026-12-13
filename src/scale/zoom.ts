import { BASE_ZOOM_RATE_DECADES_PER_S, FRAMING_FRACTION, LOG_WIDTH_MAX, LOG_WIDTH_MIN } from './constants';
import { clampLogWidth, smoothstep } from './view';

/**
 * Zoom controller (D-031, D-032, D-125, D-127, D-129).
 * - Free zoom: input moves the view by a number of decades.
 * - Autoplay: a constant number of decades per second, times the user's speed setting,
 *   easing gently near key objects. There is no skipping; the unknown gap is crossed at
 *   the same pace as everything else.
 * - Fly-to: a fast flight through the intervening scales to frame a chosen object.
 *   With reduced motion there is no flight: jumpTo() changes the view at once and the
 *   renderer covers the change with a quick fade (D-091, D-127).
 * Non-finite input is ignored, so a bad value can never poison the zoom state.
 */

export type AutoplayDirection = 'out' | 'in';

export interface Flight {
  fromLog: number;
  toLog: number;
  durationS: number;
  elapsedS: number;
}

export const SPEED_MIN = 0.25;
export const SPEED_MAX = 4;

export class ZoomController {
  logWidth: number;
  speed = 1;
  autoplay: AutoplayDirection | null = null;
  flight: Flight | null = null;
  /** log10 sizes of key objects, used to ease autoplay near them. */
  private keySizesLog: number[] = [];

  constructor(initialLogWidth: number) {
    this.logWidth = clampLogWidth(initialLogWidth);
  }

  setKeySizes(sizesM: readonly number[]): void {
    this.keySizesLog = sizesM
      .filter((s) => s > 0 && Number.isFinite(s))
      .map((s) => Math.log10(s))
      .sort((a, b) => a - b);
  }

  setSpeed(speed: number): void {
    if (!Number.isFinite(speed)) return;
    this.speed = Math.min(SPEED_MAX, Math.max(SPEED_MIN, speed));
  }

  /** Manual zoom by a number of decades (positive = zoom out). Cancels flights. */
  zoomBy(decades: number): void {
    if (!Number.isFinite(decades)) return;
    this.flight = null;
    this.logWidth = clampLogWidth(this.logWidth + decades);
  }

  startAutoplay(direction: AutoplayDirection): void {
    this.flight = null;
    this.autoplay = direction;
  }

  stopAutoplay(): void {
    this.autoplay = null;
  }

  /** Fast flight to a target view width (D-127). Duration grows with distance. */
  flyTo(targetLogWidth: number): void {
    if (!Number.isFinite(targetLogWidth)) return;
    const toLog = clampLogWidth(targetLogWidth);
    const distance = Math.abs(toLog - this.logWidth);
    const durationS = Math.min(6, Math.max(1.2, distance / 4));
    this.autoplay = null;
    this.flight = { fromLog: this.logWidth, toLog, durationS, elapsedS: 0 };
  }

  /** Reduced motion (D-091, D-127): change the view at once, with no flight. */
  jumpTo(targetLogWidth: number): void {
    if (!Number.isFinite(targetLogWidth)) return;
    this.autoplay = null;
    this.flight = null;
    this.logWidth = clampLogWidth(targetLogWidth);
  }

  /** Easing factor near key objects: slows to 50% right at a key size (D-125). */
  easingFactor(framedLog: number): number {
    let nearest = Infinity;
    for (const k of this.keySizesLog) nearest = Math.min(nearest, Math.abs(k - framedLog));
    if (!Number.isFinite(nearest)) return 1;
    return 1 - 0.5 * Math.exp(-((nearest / 0.35) ** 2));
  }

  /** Advance by dt seconds. Returns true if the view changed. */
  update(dtS: number): boolean {
    // Ignore bad or negative steps; cap long ones to avoid jumps after a stalled frame.
    const dt = Number.isFinite(dtS) ? Math.min(Math.max(dtS, 0), 0.1) : 0;
    const framedOffsetLog = Math.log10(FRAMING_FRACTION);
    if (this.flight) {
      const f = this.flight;
      f.elapsedS += dt;
      const t = Math.min(1, f.elapsedS / f.durationS);
      this.logWidth = f.fromLog + (f.toLog - f.fromLog) * smoothstep(t);
      if (t >= 1) this.flight = null;
      return true;
    }
    if (this.autoplay) {
      const sign = this.autoplay === 'out' ? 1 : -1;
      const ease = this.easingFactor(this.logWidth + framedOffsetLog);
      const next = clampLogWidth(this.logWidth + sign * BASE_ZOOM_RATE_DECADES_PER_S * this.speed * ease * dt);
      const atEnd = sign > 0 ? next >= LOG_WIDTH_MAX : next <= LOG_WIDTH_MIN;
      this.logWidth = next;
      if (atEnd) this.autoplay = null;
      return true;
    }
    return false;
  }
}
