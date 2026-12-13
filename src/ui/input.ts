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

    // Keys work anywhere on the page except in form fields, so they keep working after a
    // HUD button is pressed. Browser shortcuts (Ctrl/Cmd/Alt) are left alone.
    const onKey = (e: KeyboardEvent) => {
      const t = e.target;
      if (t instanceof HTMLInputElement || t instanceof HTMLSelectElement || t instanceof HTMLTextAreaElement) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      // "+" and "_" need Shift on many layouts, so the four character keys always take a
      // small step; Shift with the arrow keys takes a large one.
      const arrowStep = e.shiftKey ? 1 : 0.25;
      if (e.key === '+' || e.key === '=') runtime.zoomBy(-0.25);
      else if (e.key === '-' || e.key === '_') runtime.zoomBy(0.25);
      else if (e.key === 'ArrowUp') runtime.zoomBy(-arrowStep);
      else if (e.key === 'ArrowDown') runtime.zoomBy(arrowStep);
      else return;
      e.preventDefault();
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('keydown', onKey);
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('keydown', onKey);
    };
  }, [ref, runtime]);
}
