import { useEffect, useMemo, useRef, useState } from 'react';
import { Runtime } from '../engine/runtime';
import { World } from '../engine/world';
import { CosmicCanvas, hasWebGL2 } from '../scene/CosmicCanvas';
import { PLACEHOLDER_SCENE } from '../scene/placeholders';
import { Hud } from './Hud';
import { useZoomInput } from './input';

export function App() {
  const supported = useMemo(() => hasWebGL2(), []);
  const runtime = useMemo(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    return new Runtime(new World(PLACEHOLDER_SCENE), reduced);
  }, []);
  const stageRef = useRef<HTMLDivElement>(null);
  const [overlay, setOverlay] = useState<HTMLDivElement | null>(null);
  useZoomInput(stageRef, runtime);

  useEffect(() => {
    stageRef.current?.focus();
  }, []);

  if (!supported) {
    return (
      <main className="unsupported">
        <h1>Cosmic Scale</h1>
        <p>This browser or device does not support WebGL 2, which Cosmic Scale needs.</p>
      </main>
    );
  }

  return (
    <main className="app">
      <div
        ref={stageRef}
        className="stage"
        tabIndex={0}
        aria-label="Zoomable view. Scroll, pinch, or use the plus and minus keys to zoom."
      >
        <CosmicCanvas runtime={runtime} overlayContainer={overlay} />
        <div ref={setOverlay} className="overlay" />
      </div>
      <Hud runtime={runtime} />
    </main>
  );
}
