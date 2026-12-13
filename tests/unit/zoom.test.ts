import { describe, expect, it } from 'vitest';
import { BASE_ZOOM_RATE_DECADES_PER_S, LOG_WIDTH_MAX, LOG_WIDTH_MIN } from '../../src/scale/constants';
import { pathFocus } from '../../src/scale/focus';
import { opacityForPixelSize } from '../../src/scale/view';
import { ZoomController } from '../../src/scale/zoom';

describe('ZoomController', () => {
  it('clamps to the full range', () => {
    const z = new ZoomController(0);
    z.zoomBy(1000);
    expect(z.logWidth).toBe(LOG_WIDTH_MAX);
    z.zoomBy(-1000);
    expect(z.logWidth).toBe(LOG_WIDTH_MIN);
  });

  it('autoplays at a constant number of decades per second without easing targets', () => {
    const z = new ZoomController(0);
    z.startAutoplay('out');
    for (let i = 0; i < 100; i += 1) z.update(0.1);
    expect(z.logWidth).toBeCloseTo(10 * BASE_ZOOM_RATE_DECADES_PER_S, 6);
  });

  it('matches the approved autoplay lengths (D-129) to within 10%', () => {
    // Outward: a person (~1.7 m framed at 30%) to the end of the range.
    const outward = (LOG_WIDTH_MAX - Math.log10(1.7 / 0.3)) / BASE_ZOOM_RATE_DECADES_PER_S;
    expect(outward).toBeGreaterThan(162);
    expect(outward).toBeLessThan(198);
    const inward = (Math.log10(1.7 / 0.3) - LOG_WIDTH_MIN) / BASE_ZOOM_RATE_DECADES_PER_S;
    expect(inward).toBeGreaterThan(0.9 * 230);
    expect(inward).toBeLessThan(1.1 * 230);
  });

  it('stops autoplay at the end of the range', () => {
    const z = new ZoomController(LOG_WIDTH_MAX - 0.01);
    z.startAutoplay('out');
    z.update(0.1);
    expect(z.autoplay).toBeNull();
  });

  it('flies to a target and finishes there', () => {
    const z = new ZoomController(0);
    z.flyTo(20);
    for (let i = 0; i < 200; i += 1) z.update(0.05);
    expect(z.flight).toBeNull();
    expect(z.logWidth).toBeCloseTo(20, 10);
  });

  it('applies the speed setting within its limits', () => {
    const z = new ZoomController(0);
    z.setSpeed(100);
    expect(z.speed).toBe(4);
  });
});

describe('pathFocus', () => {
  const stops = [
    { id: 'person', sizeM: 1.7 },
    { id: 'earth', sizeM: 1.2742e7 },
  ];
  it('holds the focus on the smallest stop below it', () => {
    expect(pathFocus(stops, -5)).toEqual({ anchorId: 'person', towardId: null, weight: 0 });
  });
  it('glides between stops', () => {
    const f = pathFocus(stops, 4);
    expect(f.anchorId).toBe('person');
    expect(f.towardId).toBe('earth');
    expect(f.weight).toBeGreaterThan(0);
    expect(f.weight).toBeLessThan(1);
  });
  it('holds on the largest stop beyond it', () => {
    expect(pathFocus(stops, 20).anchorId).toBe('earth');
  });
});

describe('opacityForPixelSize (D-126)', () => {
  it('hides objects below 2 pixels and fades in by 6', () => {
    expect(opacityForPixelSize(1, 1000)).toBe(0);
    expect(opacityForPixelSize(6, 1000)).toBe(1);
  });
  it('fades out objects much larger than the screen', () => {
    expect(opacityForPixelSize(1000 * 1000, 1000)).toBe(0);
    expect(opacityForPixelSize(1000 * 100, 1000)).toBeGreaterThan(0);
  });
});
