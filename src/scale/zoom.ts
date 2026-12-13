import { BASE_ZOOM_RATE_DECADES_PER_S, LOG_WIDTH_MAX, LOG_WIDTH_MIN } from './constants';
import { clampLogWidth, smoothstep } from './view';

/**
 * Zoom controller (D-031, D-032, D-125, D-127, D-129).
 * - Free zoom: input moves the view by a number of decades.
 * - Autoplay: a constant number of decades per second, times the user's speed setting,
 *   easing gently near key objects. There is no skipping; the unknown gap is crossed at
 *   the same pace as everything else.
 * - Fly-to: a fast flight through the intervening scales to frame a chosen object.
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
    this.keySizesLog = sizesM.map((s) => Math.log10(s)).sort((a, b) => a - b);
  }

  setSpeed(speed: number): void {
    this.speed = Math.min(SPEED_MAX, Math.max(SPEED_MIN, speed));
  }

  /** Manual zoom by a number of decades (positive = zoom out). Cancels flights. */
  zoomBy(decades: number): void {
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
  flyTo(targetLogWidth: number, reducedMotion = false): void {
    const toLog = clampLogWidth(targetLogWidth);
    const distance = Math.abs(toLog - this.logWidth);
    const durationS = reducedMotion ? 0.6 : Math.min(6, Math.max(1.2, distance / 4));
    this.autoplay = null;
    this.flight = { fromLog: this.logWidth, toLog, durationS, elapsedS: 0 };
  }

  /** Easing factor near key objects: slows to 50% right at a key size (D-125). */
  easingFactor(framedLog: number): number {
    let nearest = Infinity;
    for (const k of this.keySizesLog) nearest = Math.min(nearest, Math.abs(k - framedLog));
    if (!Number.isFinite(nearest)) return 1;
    return 1 - 0.5 * Math.exp(-((nearest / 0.35) ** 2));
  }

  /** Advance by dt seconds. Returns true if the view changed. */
  update(dtS: number, framedOffsetLog = Math.log10(0.3)): boolean {
    const dt = Math.min(dtS, 0.1); // avoid jumps after a stalled frame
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
