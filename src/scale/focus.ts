import type { FrameTree } from './frames';
import { smoothstep } from './view';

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

/** An object is "framed" when its size is this fraction of the view width. */
export const FRAMING_FRACTION = 0.3;

export interface PathFocus {
  /** Stop whose centre the focus is measured from. */
  anchorId: string;
  /** Next larger stop the focus glides towards, if any. */
  towardId: string | null;
  /** 0 = at the anchor, 1 = at the next stop. */
  weight: number;
}

export function pathFocus(stopsAscending: readonly PathStop[], logWidth: number): PathFocus {
  if (stopsAscending.length === 0) throw new Error('A path needs at least one stop');
  const target = logWidth + Math.log10(FRAMING_FRACTION);
  const first = stopsAscending[0] as PathStop;
  if (target <= Math.log10(first.sizeM)) return { anchorId: first.id, towardId: null, weight: 0 };
  for (let i = 0; i < stopsAscending.length - 1; i += 1) {
    const a = stopsAscending[i] as PathStop;
    const b = stopsAscending[i + 1] as PathStop;
    const la = Math.log10(a.sizeM);
    const lb = Math.log10(b.sizeM);
    if (target < lb) {
      const t = (target - la) / (lb - la);
      // Hold still for the first and last 30% of the interval; glide in between.
      return { anchorId: a.id, towardId: b.id, weight: smoothstep((t - 0.3) / 0.4) };
    }
  }
  const last = stopsAscending[stopsAscending.length - 1] as PathStop;
  return { anchorId: last.id, towardId: null, weight: 0 };
}

/**
 * Offset of the camera focus from the anchor, in metres. `override` is a side-trip object
 * the camera has flown to (D-127); `overrideWeight` blends towards it.
 */
export function focusOffsetM(
  tree: FrameTree,
  focus: PathFocus,
  overrideId: string | null,
  overrideWeight: number,
): [number, number, number] {
  const out: [number, number, number] = [0, 0, 0];
  if (focus.towardId && focus.weight > 0) {
    const v = tree.vectorBetween(focus.anchorId, focus.towardId);
    const k = focus.weight * (1 - overrideWeight);
    out[0] += v[0] * k;
    out[1] += v[1] * k;
    out[2] += v[2] * k;
  }
  if (overrideId && overrideWeight > 0) {
    const v = tree.vectorBetween(focus.anchorId, overrideId);
    out[0] += v[0] * overrideWeight;
    out[1] += v[1] * overrideWeight;
    out[2] += v[2] * overrideWeight;
  }
  return out;
}

/** Position of an object relative to the camera focus, in metres. */
export function positionFromFocusM(
  tree: FrameTree,
  anchorId: string,
  focusOffset: readonly [number, number, number],
  objectId: string,
): [number, number, number] {
  const v = tree.vectorBetween(anchorId, objectId);
  return [v[0] - focusOffset[0], v[1] - focusOffset[1], v[2] - focusOffset[2]];
}
