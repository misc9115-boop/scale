import { useEffect, type RefObject } from 'react';
import type { Runtime } from '../engine/runtime';

/** Free zoom input (D-031): scroll wheel, pinch and keyboard. Positive decades zoom out. */
export function useZoomInput(ref: RefObject<HTMLElement | null>, runtime: Runtime): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const px = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY;
      runtime.zoomBy(Math.max(-1, Math.min(1, px * 0.002)));
    };

    const pointers = new Map<number, { x: number; y: number }>();
    let pinchDistance = 0;
    const distance = () => {
      const [a, b] = [...pointers.values()];
      return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
    };
    const onDown = (e: PointerEvent) => {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2) pinchDistance = distance();
    };
    const onMove = (e: PointerEvent) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2 && pinchDistance > 0) {
        const d = distance();
        if (d > 0) {
          runtime.zoomBy(-Math.log10(d / pinchDistance) * 2);
          pinchDistance = d;
        }
      }
    };
    const onUp = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinchDistance = 0;
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      const step = e.shiftKey ? 1 : 0.25;
      if (e.key === '+' || e.key === '=' || e.key === 'ArrowUp') {
        runtime.zoomBy(-step);
        e.preventDefault();
      } else if (e.key === '-' || e.key === '_' || e.key === 'ArrowDown') {
        runtime.zoomBy(step);
        e.preventDefault();
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    el.addEventListener('keydown', onKey);
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      el.removeEventListener('keydown', onKey);
    };
  }, [ref, runtime]);
}
