import { superscript } from '../scale/units';

/**
 * Screen overlay drawn with plain DOM, updated every frame without React (D-110):
 * object labels beside their objects with thin leader lines (D-037, D-169), hotspots
 * for side trips (D-034), and decade rings in the unknown gap (D-041).
 */

export interface LabelItem {
  id: string;
  text: string;
  detail: string;
  /** Screen centre and radius of the object, in CSS pixels. */
  x: number;
  y: number;
  r: number;
  kind: 'path' | 'side-trip';
  opacity: number;
}

const SVG_NS = 'http://www.w3.org/2000/svg';
const POOL = 14;

interface PooledLabel {
  el: HTMLButtonElement;
  title: HTMLSpanElement;
  detail: HTMLSpanElement;
  line: SVGLineElement;
  dot: SVGCircleElement;
  id: string | null;
}

export class OverlayLayer {
  private readonly svg: SVGSVGElement;
  private readonly labels: PooledLabel[] = [];
  private readonly rings: Array<{ circle: SVGCircleElement; text: SVGTextElement }> = [];

  constructor(container: HTMLElement, onSelect: (id: string) => void) {
    this.svg = document.createElementNS(SVG_NS, 'svg');
    this.svg.setAttribute('class', 'overlay-svg');
    this.svg.setAttribute('aria-hidden', 'true');
    container.appendChild(this.svg);
    for (let i = 0; i < 12; i += 1) {
      const circle = document.createElementNS(SVG_NS, 'circle');
      circle.setAttribute('class', 'gap-ring');
      const text = document.createElementNS(SVG_NS, 'text');
      text.setAttribute('class', 'gap-ring-label');
      this.svg.append(circle, text);
      this.rings.push({ circle, text });
    }
    for (let i = 0; i < POOL; i += 1) {
      const line = document.createElementNS(SVG_NS, 'line');
      line.setAttribute('class', 'leader');
      const dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('class', 'hotspot');
      dot.setAttribute('r', '4');
      this.svg.append(line, dot);
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'object-label';
      const title = document.createElement('span');
      title.className = 'object-label-title';
      const detail = document.createElement('span');
      detail.className = 'object-label-detail';
      el.append(title, detail);
      const pooled: PooledLabel = { el, title, detail, line, dot, id: null };
      el.addEventListener('click', () => {
        if (pooled.id) onSelect(pooled.id);
      });
      container.appendChild(el);
      this.labels.push(pooled);
    }
  }

  update(items: LabelItem[], viewportW: number, viewportH: number): void {
    this.svg.setAttribute('viewBox', `0 0 ${viewportW} ${viewportH}`);
    const placed: Array<{ x: number; y: number; w: number; h: number }> = [];
    const chosen = items.slice(0, POOL);
    // Each object keeps the same button while it stays labelled, so a button that has
    // focus, or is being pressed, never changes target under the pointer or a screen
    // reader (D-092).
    const wanted = new Set(chosen.map((item) => item.id));
    for (const p of this.labels) if (p.id !== null && !wanted.has(p.id)) hide(p);
    const byId = new Map(this.labels.filter((p) => p.id !== null).map((p) => [p.id, p]));
    const free = this.labels.filter((p) => p.id === null);
    for (const item of chosen) {
      let pooled = byId.get(item.id);
      if (!pooled) {
        pooled = free.shift();
        if (!pooled) continue;
        pooled.id = item.id;
      }
      if (pooled.title.textContent !== item.text) pooled.title.textContent = item.text;
      if (pooled.detail.textContent !== item.detail) pooled.detail.textContent = item.detail;
      const aria = `${item.text}. ${item.detail}. Fly to this object.`;
      if (pooled.el.getAttribute('aria-label') !== aria) pooled.el.setAttribute('aria-label', aria);
      const w = Math.max(90, item.text.length * 7.5 + 16);
      const h = 34;
      const reach = item.r * 0.72;
      let side = 1;
      let lx = item.x + reach + 28;
      if (lx + w > viewportW - 8) {
        side = -1;
        lx = item.x - reach - 28 - w;
      }
      let ly = item.y - reach - 18;
      ly = Math.min(Math.max(ly, 70), viewportH - 150);
      for (let tries = 0; tries < 10 && placed.some((p) => overlaps(p, lx, ly, w, h)); tries += 1) ly += h + 4;
      placed.push({ x: lx, y: ly, w, h });
      const ex = item.x + side * reach;
      const ey = item.y - reach;
      pooled.el.style.display = 'flex';
      pooled.el.style.opacity = String(item.opacity);
      pooled.el.style.transform = `translate(${lx}px, ${ly}px)`;
      pooled.el.dataset.kind = item.kind;
      pooled.line.setAttribute('x1', String(ex));
      pooled.line.setAttribute('y1', String(ey));
      pooled.line.setAttribute('x2', String(side > 0 ? lx : lx + w));
      pooled.line.setAttribute('y2', String(ly + h / 2));
      pooled.line.style.display = '';
      pooled.line.style.opacity = String(item.opacity * 0.8);
      pooled.dot.style.display = item.kind === 'side-trip' ? '' : 'none';
      pooled.dot.setAttribute('cx', String(item.x));
      pooled.dot.setAttribute('cy', String(item.y));
    }
  }

  /** Decade rings around the focus while inside the unknown gap (D-041). */
  updateGapRings(active: boolean, cx: number, cy: number, logWidth: number, viewportW: number): void {
    let used = 0;
    if (active) {
      const lowest = Math.ceil(logWidth - 3);
      for (let n = lowest; n <= Math.floor(logWidth) && used < this.rings.length; n += 1) {
        const diameterPx = 10 ** (n - logWidth) * viewportW;
        if (diameterPx < 24 || diameterPx > viewportW * 0.95) continue;
        const ring = this.rings[used] as { circle: SVGCircleElement; text: SVGTextElement };
        ring.circle.setAttribute('cx', String(cx));
        ring.circle.setAttribute('cy', String(cy));
        ring.circle.setAttribute('r', String(diameterPx / 2));
        ring.circle.style.display = '';
        ring.text.setAttribute('x', String(cx + diameterPx / 2 + 6));
        ring.text.setAttribute('y', String(cy));
        ring.text.textContent = `10${superscript(n)} m`;
        ring.text.style.display = '';
        used += 1;
      }
    }
    for (let i = used; i < this.rings.length; i += 1) {
      const ring = this.rings[i] as { circle: SVGCircleElement; text: SVGTextElement };
      ring.circle.style.display = 'none';
      ring.text.style.display = 'none';
    }
  }

  dispose(): void {
    this.svg.remove();
    for (const l of this.labels) l.el.remove();
  }
}

function hide(p: PooledLabel) {
  p.id = null;
  p.el.style.display = 'none';
  p.line.style.display = 'none';
  p.dot.style.display = 'none';
}

function overlaps(p: { x: number; y: number; w: number; h: number }, x: number, y: number, w: number, h: number) {
  return x < p.x + p.w && x + w > p.x && y < p.y + p.h && y + h > p.y;
}
