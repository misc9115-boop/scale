import { FRAMING_FRACTION, pathFocus, positionFromFocusM, type PathFocus } from '../scale/focus';
import { metresToView, smoothstep } from '../scale/view';
import { ZoomController, type AutoplayDirection } from '../scale/zoom';
import type { World } from './world';

/** What the interface needs to show; published at most ~15 times a second. */
export interface RuntimeSnapshot {
  logWidth: number;
  autoplay: AutoplayDirection | null;
  speed: number;
  flying: boolean;
  overrideId: string | null;
  inGap: boolean;
  reducedMotion: boolean;
  /** Increases on every reduced-motion jump, so the interface can play a short fade (D-127). */
  cutCount: number;
}

type Listener = (s: RuntimeSnapshot) => void;

/**
 * Animation state lives here, outside React (D-110). The renderer calls tick() every
 * frame; the interface subscribes to throttled snapshots.
 */
export class Runtime {
  readonly world: World;
  readonly zoom: ZoomController;
  focus: PathFocus;
  /** Side-trip object the camera has flown to (D-034, D-127), or null on the main path. */
  overrideId: string | null = null;
  overrideWeight = 0;
  private overrideTarget = 0;
  private flightTargetLog: number | null = null;
  reducedMotion: boolean;
  /** Reduced-motion jumps so far; see RuntimeSnapshot.cutCount. */
  cutCount = 0;
  private listeners = new Set<Listener>();
  private sinceEmit = Infinity;

  constructor(world: World, reducedMotion = false) {
    this.world = world;
    this.reducedMotion = reducedMotion;
    this.zoom = new ZoomController(Math.log10(world.start.sizeM / FRAMING_FRACTION));
    this.zoom.setKeySizes(world.pathStops.map((s) => s.sizeM));
    this.focus = pathFocus(world.pathStops, this.zoom.logWidth);
    this.recompute();
  }

  get logWidth(): number {
    return this.zoom.logWidth;
  }

  /** True when the framed size lies in the unknown gap (D-020, D-041). */
  get inGap(): boolean {
    const framed = 10 ** this.zoom.logWidth * FRAMING_FRACTION;
    return framed < this.world.gapUpperM;
  }

  tick(dtS: number): void {
    this.zoom.update(dtS);
    const flight = this.zoom.flight;
    if (this.overrideTarget === 1 && this.flightTargetLog !== null) {
      // While flying to a side trip, the focus approaches the target in step with the
      // zoom, so the target stays at a sensible distance on screen (D-127).
      const remaining = Math.abs(this.zoom.logWidth - this.flightTargetLog);
      this.overrideWeight = flight ? Math.max(this.overrideWeight, 10 ** -remaining) : 1;
      if (!flight) this.flightTargetLog = null;
    } else if (this.overrideWeight !== this.overrideTarget) {
      const rate = this.reducedMotion ? 6 : 1.2;
      const step = rate * Math.min(dtS, 0.1);
      this.overrideWeight =
        this.overrideTarget > this.overrideWeight
          ? Math.min(this.overrideTarget, this.overrideWeight + step)
          : Math.max(this.overrideTarget, this.overrideWeight - step);
      if (this.overrideWeight === 0) this.overrideId = null;
    }
    this.recompute();
    this.sinceEmit += dtS;
    if (this.sinceEmit > 1 / 15) this.emit();
  }

  private recompute(): void {
    this.focus = pathFocus(this.world.pathStops, this.zoom.logWidth);
  }

  /** Position of an object in view units, relative to the camera focus. */
  viewPosition(id: string, out: [number, number, number]): [number, number, number] {
    const m = positionFromFocusM(this.world.tree, this.focus, this.overrideId, smoothstep(this.overrideWeight), id);
    const L = this.zoom.logWidth;
    out[0] = metresToView(m[0], L);
    out[1] = metresToView(m[1], L);
    out[2] = metresToView(m[2], L);
    return out;
  }

  flyToObject(id: string): void {
    const target = this.world.get(id);
    const targetLog = Math.log10(target.sizeM / FRAMING_FRACTION);
    const sideTrip = target.role === 'side-trip';
    if (this.reducedMotion) {
      // Reduced motion: no flight. Cut straight to the target behind a short fade (D-127).
      this.zoom.stopAutoplay();
      this.zoom.jumpTo(targetLog);
      this.overrideId = sideTrip ? id : null;
      this.overrideTarget = sideTrip ? 1 : 0;
      this.overrideWeight = this.overrideTarget;
      this.flightTargetLog = null;
      this.cutCount += 1;
      this.recompute();
      this.emit();
      return;
    }
    if (sideTrip) {
      this.overrideId = id;
      this.overrideTarget = 1;
      this.overrideWeight = 0;
      this.flightTargetLog = targetLog;
    } else {
      this.overrideTarget = 0;
      this.flightTargetLog = null;
    }
    this.zoom.flyTo(targetLog);
    this.emit();
  }

  returnToPath(): void {
    this.overrideTarget = 0;
    this.flightTargetLog = null;
    if (this.reducedMotion && this.overrideId) {
      this.overrideWeight = 0;
      this.overrideId = null;
      this.cutCount += 1;
      this.recompute();
    }
    this.emit();
  }

  zoomBy(decades: number): void {
    this.zoom.zoomBy(decades);
    this.emit();
  }

  startTour(direction: AutoplayDirection): void {
    if (this.overrideId) this.returnToPath();
    this.zoom.startAutoplay(direction);
    this.emit();
  }

  stopTour(): void {
    this.zoom.stopAutoplay();
    this.emit();
  }

  setSpeed(speed: number): void {
    this.zoom.setSpeed(speed);
    this.emit();
  }

  setReducedMotion(on: boolean): void {
    this.reducedMotion = on;
    this.emit();
  }

  snapshot(): RuntimeSnapshot {
    return {
      logWidth: this.zoom.logWidth,
      autoplay: this.zoom.autoplay,
      speed: this.zoom.speed,
      flying: this.zoom.flight !== null,
      overrideId: this.overrideId,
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

  private emit(): void {
    this.sinceEmit = 0;
    const s = this.snapshot();
    for (const fn of this.listeners) fn(s);
  }
}
