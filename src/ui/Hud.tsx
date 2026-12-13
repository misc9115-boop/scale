import { useEffect, useState } from 'react';
import type { Runtime, RuntimeSnapshot } from '../engine/runtime';
import { LOG_WIDTH_MAX, LOG_WIDTH_MIN, LIGHT_YEAR_M, PLANCK_LENGTH_M } from '../scale/constants';
import { FRAMING_FRACTION } from '../scale/focus';
import { formatHuman, formatParsecs, formatScientific, niceScaleBarLength, superscript } from '../scale/units';
import { SPEED_MAX, SPEED_MIN } from '../scale/zoom';

const SPEEDS = [0.25, 0.5, 1, 2, 4].filter((s) => s >= SPEED_MIN && s <= SPEED_MAX);

function useSnapshot(runtime: Runtime): RuntimeSnapshot {
  const [snap, setSnap] = useState(() => runtime.snapshot());
  useEffect(() => runtime.subscribe(setSnap), [runtime]);
  return snap;
}

function useViewportWidth(): number {
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

export function Hud({ runtime }: { runtime: Runtime }) {
  const snap = useSnapshot(runtime);
  const vw = useViewportWidth();
  const widthM = 10 ** snap.logWidth;
  const human = formatHuman(widthM);
  const astro = widthM >= 0.1 * LIGHT_YEAR_M ? formatParsecs(widthM) : null;

  // Scale bar (D-035): a 1-2-5 length no longer than a quarter of the screen.
  const barM = niceScaleBarLength(widthM * 0.25);
  const barPx = (barM / widthM) * vw;

  const touring = snap.autoplay !== null;
  return (
    <div className="hud">
      {snap.cutCount > 0 && <div key={snap.cutCount} className="cut-fade" aria-hidden="true" data-testid="cut-fade" />}
      <header className="hud-top">
        <div className="readout" role="status" aria-live="off">
          <span className="readout-label">Field of view</span>
          <span className="readout-sci" data-testid="fov-scientific">
            {formatScientific(widthM)}
          </span>
          <span className="readout-human" data-testid="fov-human">
            {human.text}
            {astro ? ` · ${astro}` : ''}
          </span>
        </div>
        <div className="prototype-badge" title="Build step 2: technical prototype (D-157)">
          Prototype · placeholder objects, not sourced values
        </div>
      </header>

      {snap.inGap && (
        <div className="gap-notice" role="note" data-testid="gap-notice">
          Unknown region: no structure has been measured at these scales. Scale markers only.
        </div>
      )}

      <footer className="hud-bottom">
        <div className="scale-bar" aria-label={`Scale bar: ${formatHuman(barM).text}`}>
          <div className="scale-bar-line" style={{ width: `${barPx}px` }} />
          <span className="scale-bar-text">{formatHuman(barM).text}</span>
        </div>

        <JourneyTape runtime={runtime} logWidth={snap.logWidth} cutCount={snap.cutCount} />

        <div className="controls" role="toolbar" aria-label="Journey controls">
          <button type="button" onClick={() => runtime.zoomBy(-0.5)} aria-label="Zoom in">
            +
          </button>
          <button type="button" onClick={() => runtime.zoomBy(0.5)} aria-label="Zoom out">
            −
          </button>
          <button
            type="button"
            className={snap.autoplay === 'in' ? 'active' : ''}
            onClick={() => (snap.autoplay === 'in' ? runtime.stopTour() : runtime.startTour('in'))}
          >
            {snap.autoplay === 'in' ? 'Pause' : 'Tour inward'}
          </button>
          <button
            type="button"
            className={snap.autoplay === 'out' ? 'active' : ''}
            onClick={() => (snap.autoplay === 'out' ? runtime.stopTour() : runtime.startTour('out'))}
          >
            {snap.autoplay === 'out' ? 'Pause' : 'Tour outward'}
          </button>
          <label className="speed">
            Speed
            <select
              value={snap.speed}
              onChange={(e) => runtime.setSpeed(Number(e.target.value))}
              aria-label="Zoom speed"
            >
              {SPEEDS.map((s) => (
                <option key={s} value={s}>
                  {s}×
                </option>
              ))}
            </select>
          </label>
          <label className="toggle">
            <input
              type="checkbox"
              checked={snap.reducedMotion}
              onChange={(e) => runtime.setReducedMotion(e.target.checked)}
            />
            Reduce motion
          </label>
          {snap.overrideId && (
            <button type="button" onClick={() => runtime.returnToPath()}>
              Back to path
            </button>
          )}
          {touring && <span className="touring">Touring…</span>}
        </div>
      </footer>
    </div>
  );
}

/**
 * Journey tape (D-035, D-168): the whole range from the Planck length to the observable
 * universe, with the current position and a tick for every object. Tapping a tick flies there.
 */
function JourneyTape({ runtime, logWidth, cutCount }: { runtime: Runtime; logWidth: number; cutCount: number }) {
  // After a reduced-motion jump the marker glides along the tape while the view fades (D-127).
  const [seenCut, setSeenCut] = useState(cutCount);
  const [gliding, setGliding] = useState(false);
  if (cutCount !== seenCut) {
    setSeenCut(cutCount);
    setGliding(true);
  }
  useEffect(() => {
    if (!gliding) return;
    const t = window.setTimeout(() => setGliding(false), 700);
    return () => window.clearTimeout(t);
  }, [gliding, cutCount]);
  const span = LOG_WIDTH_MAX - LOG_WIDTH_MIN;
  const pct = (log: number) => ((log - LOG_WIDTH_MIN) / span) * 100;
  const framedLog = (sizeM: number) => Math.log10(sizeM / FRAMING_FRACTION);
  const gapFrom = pct(framedLog(PLANCK_LENGTH_M));
  const gapTo = pct(framedLog(runtime.world.gapUpperM));
  const decades = [];
  for (let n = -35; n <= 25; n += 5) decades.push(n);
  return (
    <div className="tape" aria-label="Journey tape">
      <div className="tape-track">
        <div className="tape-gap" style={{ left: `${gapFrom}%`, width: `${gapTo - gapFrom}%` }} title="Unknown region" />
        {decades.map((n) => (
          <span key={n} className="tape-decade" style={{ left: `${pct(n)}%` }}>
            10{superscript(n)}
          </span>
        ))}
        {runtime.world.objects
          .filter((o) => o.role !== 'frame')
          .map((o) => (
            <button
              key={o.id}
              type="button"
              className={`tape-tick ${o.role}`}
              style={{ left: `${pct(framedLog(o.sizeM))}%` }}
              onClick={() => runtime.flyToObject(o.id)}
              aria-label={`Fly to ${o.name}`}
              title={o.name}
              data-testid={`tick-${o.id}`}
            />
          ))}
        <div className={gliding ? 'tape-marker gliding' : 'tape-marker'} style={{ left: `${pct(logWidth)}%` }} data-testid="tape-marker" />
      </div>
    </div>
  );
}
