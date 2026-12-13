import { FRAMING_FRACTION } from './constants';
import type { FrameTree } from './frames';
import { smoothstep } from './view';

export { FRAMING_FRACTION };

/**
 * Camera focus along a path (D-014, D-125). Each path is a list of stops ordered from
 * smallest to largest. As the view widens, the focus glides from one stop's centre to
 * the next, so zooming out of a person drifts towards the centre of the Earth, then of
 * the Sun, and so on. The glide happens in the middle part of each interval, leaving the
 * camera still around each key object.
 */

export interface PathStop {
  readonly id: string;
  readonly sizeM: number;
}

export interface PathFocus {
  /** Stop whose centre the focus is measured from. */
  anchorId: string;
  /** Next larger stop the focus glides towards, if any. */
  towardId: string | null;
  /** 0 = at the anchor, 1 = at the next stop. */
  weight: number;
}

/** Throws unless every stop has a positive, finite size and they ascend. */
export function assertValidStops(stops: readonly PathStop[]): void {
  if (stops.length === 0) throw new Error('A path needs at least one stop');
  let previous = 0;
  for (const s of stops) {
    if (!(s.sizeM > 0) || !Number.isFinite(s.sizeM)) throw new Error(`Stop ${s.id} has an invalid size`);
    if (s.sizeM < previous) throw new Error(`Stops must ascend by size (at ${s.id})`);
    previous = s.sizeM;
  }
}

/** log10 of the view width at which an object of this size fills FRAMING_FRACTION of it. */
export function framedLogWidth(sizeM: number): number {
  if (!(sizeM > 0) || !Number.isFinite(sizeM)) throw new Error(`Invalid size: ${sizeM}`);
  return Math.log10(sizeM / FRAMING_FRACTION);
}

export function pathFocus(stopsAscending: readonly PathStop[], logWidth: number): PathFocus {
  if (stopsAscending.length === 0) throw new Error('A path needs at least one stop');
  if (!Number.isFinite(logWidth)) throw new Error(`Invalid log width: ${logWidth}`);
  const target = logWidth + Math.log10(FRAMING_FRACTION);
  const first = stopsAscending[0] as PathStop;
  if (target <= Math.log10(first.sizeM)) return { anchorId: first.id, towardId: null, weight: 0 };
  for (let i = 0; i < stopsAscending.length - 1; i += 1) {
    const a = stopsAscending[i] as PathStop;
    const b = stopsAscending[i + 1] as PathStop;
    const la = Math.log10(a.sizeM);
    const lb = Math.log10(b.sizeM);
    if (target < lb) {
      const t = lb > la ? (target - la) / (lb - la) : 1;
      // Hold still for the first and last 30% of the interval; glide in between.
      return { anchorId: a.id, towardId: b.id, weight: smoothstep((t - 0.3) / 0.4) };
    }
  }
  const last = stopsAscending[stopsAscending.length - 1] as PathStop;
  return { anchorId: last.id, towardId: null, weight: 0 };
}

/**
 * Position of an object relative to the camera focus, in metres.
 *
 * On the path the focus is anchor + w·(toward − anchor). During a flight to a side trip
 * (D-127) it blends towards the side-trip object with weight b. Each part is measured
 * from a nearby object, never as the difference of two large vectors, so precision holds
 * even when the side trip is in another galaxy (D-118).
 */
export function positionFromFocusM(
  tree: FrameTree,
  focus: PathFocus,
  overrideId: string | null,
  overrideWeight: number,
  objectId: string,
): [number, number, number] {
  if (Number.isNaN(overrideWeight)) throw new Error('Invalid override weight: NaN');
  const b = overrideId ? Math.min(1, Math.max(0, overrideWeight)) : 0;
  const out: [number, number, number] = [0, 0, 0];
  if (b < 1) {
    const v = tree.vectorBetween(focus.anchorId, objectId);
    if (focus.towardId && focus.weight > 0) {
      const t = tree.vectorBetween(focus.anchorId, focus.towardId);
      v[0] -= focus.weight * t[0];
      v[1] -= focus.weight * t[1];
      v[2] -= focus.weight * t[2];
    }
    out[0] += (1 - b) * v[0];
    out[1] += (1 - b) * v[1];
    out[2] += (1 - b) * v[2];
  }
  if (b > 0 && overrideId) {
    const v = tree.vectorBetween(overrideId, objectId);
    out[0] += b * v[0];
    out[1] += b * v[1];
    out[2] += b * v[2];
  }
  return out;
}
