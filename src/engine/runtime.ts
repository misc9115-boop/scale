import { FRAMING_FRACTION, framedLogWidth, pathFocus, positionFromFocusM, type PathFocus } from '../scale/focus';
import { panZoomPath, type PanZoomPath } from '../scale/panzoom';
import { metresToView, smoothstep } from '../scale/view';
import { ZoomController, type AutoplayDirection } from '../scale/zoom';
import type { World } from './world';

/** What the interface needs to show; published at most ~15 times a second. */
export interface RuntimeSnapshot {
  logWidth: number;
  autoplay: AutoplayDirection | null;
  speed: number;
  flying: boolean;
  /** Side-trip object the camera is on or flying to, or null. */
  overrideId: string | null;
  /** True when the camera is not looking along the main path (offer "Back to path"). */
  offPath: boolean;
  inGap: boolean;
  reducedMotion: boolean;
  /** Increases on every reduced-motion jump, so the interface can play a short fade (D-127). */
  cutCount: number;
}

type Listener = (s: RuntimeSnapshot) => void;

/** Weighted anchors of a focus: null is the moving main-path focus, a string an object id. */
type Mix = ReadonlyArray<readonly [string | null, number]>;
const PATH_MIX: Mix = [[null, 1]];

const isPathMix = (m: Mix) => m.length === 1 && m[0]?.[0] === null;

/** A flight that zooms and pans together (D-127, I-032). */
interface Trip {
  path: PanZoomPath;
  durationS: number;
  elapsedS: number;
  /** Tour to start when the flight lands (a tour asked for while off the path). */
  thenTour: AutoplayDirection | null;
  /** Focus once landed (the target before pinning). */
  landOn: Mix;
}

/**
 * The same mix with the main-path focus replaced by the objects it lies between at the
 * given zoom: anchor + w·(toward − anchor) = (1 − w)·anchor + w·toward.
 */
function pinned(mix: Mix, focus: PathFocus): Mix {
  const out = new Map<string | null, number>();
  const add = (a: string | null, c: number) => out.set(a, (out.get(a) ?? 0) + c);
  for (const [a, c] of mix) {
    if (a !== null) add(a, c);
    else if (focus.towardId && focus.weight > 0) {
      add(focus.anchorId, c * (1 - focus.weight));
      add(focus.towardId, c * focus.weight);
    } else add(focus.anchorId, c);
  }
  return [...out].filter(([, c]) => c > 0);
}

/** Flight duration from its length in decades, as for plain zoom flights (D-127). */
const flightDuration = (decades: number) => Math.min(6, Math.max(1.2, decades / 4));

/**
 * Animation state lives here, outside React (D-110). The renderer calls tick() every
 * frame; the interface subscribes to throttled snapshots.
 */
export class Runtime {
  readonly world: World;
  readonly zoom: ZoomController;
  focus: PathFocus;
  /**
   * Where the camera looks (D-034, D-127): a blend from one focus mix to another. A mix
   * is a weighted set of anchors, where null is the moving focus on the main path and a
   * string is an object (a side trip). The camera looks at (1 − weight) · from +
   * weight · to. Every change starts from the mix on screen at that moment, so the view
   * never jumps.
   */
  private from: Mix = PATH_MIX;
  private to: Mix = PATH_MIX;
  private weight = 1;
  private trip: Trip | null = null;
  reducedMotion: boolean;
  /** Reduced-motion jumps so far; see RuntimeSnapshot.cutCount. */
  cutCount = 0;
  private listeners = new Set<Listener>();
  private sinceEmit = Infinity;
  private lastEmitted: RuntimeSnapshot | null = null;

  constructor(world: World, reducedMotion = false) {
    this.world = world;
    this.reducedMotion = reducedMotion;
    this.zoom = new ZoomController(framedLogWidth(world.start.sizeM));
    this.zoom.setKeySizes(world.pathStops.map((s) => s.sizeM));
    this.focus = pathFocus(world.pathStops, this.zoom.logWidth);
  }

  get logWidth(): number {
    return this.zoom.logWidth;
  }

  /** True when the framed size lies in the unknown gap (D-020, D-041). */
  get inGap(): boolean {
    const framed = 10 ** this.zoom.logWidth * FRAMING_FRACTION;
    return framed < this.world.gapUpperM;
  }

  /** Side-trip object the camera is on or flying to, or null. */
  get overrideId(): string | null {
    const target = this.target;
    const only = target.length === 1 ? target[0] : undefined;
    // A frozen view can rest on a single path object; that is not a side trip.
    if (!only || only[0] === null) return null;
    return this.world.get(only[0]).role === 'side-trip' ? only[0] : null;
  }

  /** The focus the camera is on, or will land on when the current flight ends. */
  private get target(): Mix {
    return this.trip ? this.trip.landOn : this.to;
  }

  /** True when the camera is not looking along the main path. */
  get offPath(): boolean {
    return !isPathMix(this.target);
  }

  tick(dtS: number): void {
    const trip = this.trip;
    if (trip) {
      trip.elapsedS += Number.isFinite(dtS) ? Math.min(Math.max(dtS, 0), 0.1) : 0;
      const t = Math.min(1, trip.elapsedS / trip.durationS);
      const s = trip.path.S * smoothstep(t);
      this.zoom.jumpTo(trip.path.logWidthAt(s));
      this.weight = trip.path.fractionAt(s);
      if (t >= 1) {
        this.weight = 1;
        this.from = this.to = trip.landOn;
        this.trip = null;
        if (trip.thenTour) this.zoom.startAutoplay(trip.thenTour);
      }
    } else {
      this.zoom.update(dtS);
    }
    this.focus = pathFocus(this.world.pathStops, this.zoom.logWidth);
    this.sinceEmit += dtS;
    if (this.sinceEmit > 1 / 15 && this.changedSinceEmit()) this.emit();
  }

  /** Position of an object in view units, relative to the camera focus. */
  viewPosition(id: string, out: [number, number, number]): [number, number, number] {
    const m = this.positionM(id);
    const L = this.zoom.logWidth;
    out[0] = metresToView(m[0], L);
    out[1] = metresToView(m[1], L);
    out[2] = metresToView(m[2], L);
    return out;
  }

  /** Position of an object in metres relative to the camera focus, in float64. */
  positionM(id: string): [number, number, number] {
    return this.positionInMix(id, this.currentMix(), this.focus);
  }

  private positionInMix(id: string, mix: Mix, focus: PathFocus): [number, number, number] {
    const out: [number, number, number] = [0, 0, 0];
    for (const [anchor, c] of mix) {
      if (!(c > 0)) continue;
      const v =
        anchor === null
          ? positionFromFocusM(this.world.tree, focus, null, 0, id)
          : this.world.tree.vectorBetween(anchor, id);
      // A weight of exactly 1 leaves the vector untouched, so a settled view is exact.
      out[0] += c * v[0];
      out[1] += c * v[1];
      out[2] += c * v[2];
    }
    return out;
  }

  /** The focus mix the camera shows right now. */
  private currentMix(): Mix {
    if (this.weight >= 1) return this.to;
    if (this.weight <= 0) return this.from;
    const weights = new Map<string | null, number>();
    for (const [a, c] of this.from) weights.set(a, (weights.get(a) ?? 0) + (1 - this.weight) * c);
    for (const [a, c] of this.to) weights.set(a, (weights.get(a) ?? 0) + this.weight * c);
    return [...weights].filter(([, c]) => c > 0);
  }

  /** Stop where the camera is: the current mix becomes the settled focus. */
  private freeze(): void {
    const mix = this.currentMix();
    this.from = this.to = mix;
    this.weight = 1;
    this.trip = null;
  }

  /** Cut straight to a focus and width behind a short fade (reduced motion, D-127). */
  private cut(target: Mix, logWidth: number): void {
    this.trip = null;
    this.zoom.stopAutoplay();
    this.zoom.jumpTo(logWidth);
    this.from = this.to = target;
    this.weight = 1;
    this.cutCount += 1;
    this.focus = pathFocus(this.world.pathStops, this.zoom.logWidth);
  }

  /** Fly to a focus mix and view width, zooming and panning together. */
  private startTrip(target: Mix, toLog: number, thenTour: AutoplayDirection | null = null): void {
    const fromLog = this.zoom.logWidth;
    const fromMix = this.currentMix();
    // Distance between the focus now and the target focus once the flight has landed,
    // measured through an object at the target, so no large offsets cancel.
    const targetFocus = pathFocus(this.world.pathStops, toLog);
    const first = target[0];
    const probe = target.length === 1 && first && first[0] !== null ? first[0] : targetFocus.anchorId;
    const here = this.positionInMix(probe, fromMix, this.focus);
    const there = this.positionInMix(probe, target, targetFocus);
    const distanceM = Math.hypot(here[0] - there[0], here[1] - there[1], here[2] - there[2]);
    const path = panZoomPath(fromLog, toLog, distanceM);
    this.zoom.stopAutoplay();
    this.zoom.jumpTo(fromLog); // ends any plain zoom flight
    // Pin both ends to fixed objects for the flight: the main-path focus moves with the
    // zoom, and the flight changes the zoom.
    this.from = pinned(fromMix, this.focus);
    this.to = pinned(target, targetFocus);
    this.weight = 0;
    this.trip = { path, durationS: flightDuration(path.equivalentDecades), elapsedS: 0, thenTour, landOn: target };
  }

  flyToObject(id: string): void {
    const target = this.world.get(id);
    const targetLog = framedLogWidth(target.sizeM);
    const mix: Mix = target.role === 'side-trip' ? [[id, 1]] : PATH_MIX;
    // Already settled on this side trip at its framing: nothing to do.
    if (!this.trip && !this.zoom.flight && this.overrideId === id && this.zoom.logWidth === targetLog) return;
    if (this.reducedMotion) {
      this.cut(mix, targetLog);
    } else if (isPathMix(mix) && !this.trip && isPathMix(this.to)) {
      // Along the main path the focus follows the zoom, so a plain zoom flight is enough.
      this.trip = null;
      this.zoom.flyTo(targetLog);
    } else {
      this.startTrip(mix, targetLog);
    }
    this.emit();
  }

  returnToPath(): void {
    if (this.offPath) {
      if (this.reducedMotion) this.cut(PATH_MIX, this.zoom.logWidth);
      else this.startTrip(PATH_MIX, this.zoom.logWidth);
    }
    this.emit();
  }

  zoomBy(decades: number): void {
    // Manual zoom during a flight: the person has taken over, so the camera stops where
    // it is, and "Back to path" stays on offer (I-032).
    if (this.trip) this.freeze();
    this.zoom.zoomBy(decades);
    this.emit();
  }

  startTour(direction: AutoplayDirection): void {
    if (this.trip && isPathMix(this.trip.landOn)) {
      // Already flying back to the path: the tour starts when the camera arrives.
      this.trip.thenTour = direction;
    } else if (this.trip || !isPathMix(this.to)) {
      // Off the path: return to it first (D-127).
      if (this.reducedMotion) {
        this.cut(PATH_MIX, this.zoom.logWidth);
        this.zoom.startAutoplay(direction);
      } else {
        this.startTrip(PATH_MIX, this.zoom.logWidth, direction);
      }
    } else {
      this.zoom.startAutoplay(direction);
    }
    this.emit();
  }

  stopTour(): void {
    if (this.trip) this.trip.thenTour = null;
    this.zoom.stopAutoplay();
    this.emit();
  }

  setSpeed(speed: number): void {
    this.zoom.setSpeed(speed);
    this.emit();
  }

  setReducedMotion(on: boolean): void {
    this.reducedMotion = on;
    // Motion switched off mid-flight: finish the flight at once (D-127).
    if (on && this.trip) this.cut(this.trip.landOn, this.trip.path.logWidthAt(this.trip.path.S));
    else if (on && this.zoom.flight) this.cut(this.to, this.zoom.flight.toLog);
    this.emit();
  }

  snapshot(): RuntimeSnapshot {
    return {
      logWidth: this.zoom.logWidth,
      autoplay: this.zoom.autoplay ?? this.trip?.thenTour ?? null,
      speed: this.zoom.speed,
      flying: this.zoom.flight !== null || this.trip !== null,
      overrideId: this.overrideId,
      offPath: this.offPath,
      inGap: this.inGap,
      reducedMotion: this.reducedMotion,
      cutCount: this.cutCount,
    };
  }

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn(this.snapshot());
    return () => this.listeners.delete(fn);
  }

  /** True when the snapshot differs from the last one sent, so an idle view sends none. */
  private changedSinceEmit(): boolean {
    const last = this.lastEmitted;
    if (!last) return true;
    const now = this.snapshot();
    return (Object.keys(now) as Array<keyof RuntimeSnapshot>).some((k) => now[k] !== last[k]);
  }

  private emit(): void {
    this.sinceEmit = 0;
    const s = this.snapshot();
    this.lastEmitted = s;
    for (const fn of this.listeners) fn(s);
  }
}
