# 6. Math and Rendering Specification

**Status: draft for owner approval (D-128).** This document describes what the prototype
engine does (PRs #2 and #3). Numbers that the decision log does not fix are inferred
decisions (I-xxx in `inferred-decisions.md`), marked where they are used. I-033 to I-035
were added with this document to cover numbers that had no entry before. I-032 (flights to
side trips) is recorded in PR #3, together with the code it describes, so this document
should merge after PR #3.
The owner approves the technical details as a whole (D-128). Anything a user would notice
is listed under "Open points".

## 1. Coordinates (D-118)

- **Scale frames.** Every object has one parent, its containing frame. Its position is an
  offset from the parent, in metres. Exactly one object (the observable universe) has no
  parent. A frame tree with a missing parent, a loop, more than one root or a non-finite
  offset is rejected.
- **Number format (I-008).** An offset is a single float64. A float64 holds a value plus
  a power of two (about 15–16 significant decimal digits, exponents to ±308). This is how
  "local value plus a power of ten" is read here.
- **Vectors between objects** are summed only below their lowest common ancestor. The large
  offsets above it never enter the sum, so the result keeps the precision of the small
  offsets. Tests recover a 2 × 10⁻¹⁵ m offset exactly in a tree with 3 × 10²⁴ m offsets,
  and keep a 2 × 10⁻¹⁶ m offset correct to within 5 × 10⁻³¹ m while the view is framed at
  the Planck length.

## 2. View units and the camera (D-033, D-118, D-121)

- **View width.** The view is described by L = log₁₀(width of the field of view at the
  focus, in metres). The renderer works in view units: 1 view unit = 10^L m. Everything on
  screen therefore has coordinates of order 1, which the GPU's 32-bit floats represent
  well. Rendering is camera-relative: the focus point is always the origin.
- **Field of view (I-009).** The wider screen direction spans 30°. That means horizontal
  on landscape screens and vertical on portrait screens. The camera is placed so that the
  focus plane is exactly one screen width (1 view unit) across.
- **Tilt (I-009).** The camera looks down at the focus at a fixed 28° from the
  perpendicular, which gives depth and parallax (D-033). Users cannot rotate it.
- **Clipping.** The near plane is at 10⁻⁴ and the far plane at 10⁴ times the focus
  distance. Objects more than 10⁴ view widths from the focus along any axis are not drawn
  (I-014).
- **Depth (D-119).** Reversed-Z is used where the device has `EXT_clip_control`; otherwise
  a logarithmic depth buffer.

## 3. Scale accuracy (D-121)

- **Framing (I-011).** An object is "in view" when its headline size fills 30% of the
  screen width. The view width that frames a size s is L = log₁₀(s / 0.3).
- **Range (D-006).** The zoom range runs from the Planck length framed at 30%
  (L ≈ −34.27) to the 8.8 × 10²⁶ m observable universe framed at 30% (L ≈ 27.47). That is
  61.7 decades.
- **The 1% guarantee (I-010).** At the focus depth, the guarantee covers every object
  inside a circle around the screen centre whose radius is ¼ of the screen's longer side.
  The focus plane is the plane through the focus that faces the camera.
- **Outside the guarantee.**
  - Toward the edges, perspective makes objects larger than true (by 1/cos θ − 1 at θ off
    axis): about 3.5% at the longer-edge midpoints on every screen shape, and in the
    corners about 4.5% on 16:9 screens, 5.5% on 4:3 and up to about 7% on square screens.
  - Objects nearer to or farther from the camera than the focus plane look larger or
    smaller with depth, as in any 3D view. On a landscape screen, an object 0.15 view
    widths up the tilted ground is about 3.6% smaller (the test uses 1920×1080).
  - This is conflict **C-3**, for the owner to resolve.
- **Tests.** Expected pixel sizes are written out by hand. Measured sizes come from
  projecting sampled points on a sphere's surface through the real camera, after the
  float32 conversion. The tests cover:
  - three screen shapes: 1920×1080, 390×844 and 844×390;
  - every decade of the range, at framings of 1%, 10% and 30%;
  - eight off-centre directions at the focus depth, the edge stretch, and the change in size
    with depth;
  - the full pipeline (frame tree → focus → view units → camera) at both ends of the range;
  - exact positions while the focus glides between path stops.

  Deliberately injected errors make the tests fail: a field of view 1% off, a conversion
  factor 1.2% off, a flipped axis, a tilt of 0, or summing offsets above the lowest common
  ancestor.

## 4. Focus along a path (D-014, D-125)

- A path is a list of stops from smallest to largest. Their sizes must be positive,
  finite and never decreasing (two stops may have the same size).
- **Gliding.** As the view widens from one stop's framing to the next, the focus glides
  from the smaller stop's centre to the larger one's. It holds still for the first and
  last 30% of each interval, and glides with a smoothstep curve in between (I-033). The
  smaller stop therefore stays centred while it is being looked at.
- **Side trips (D-034, D-127, I-032).** The camera's focus is a weighted mix of anchors:
  the moving path focus and fixed objects. A flight blends from the mix on screen to the
  target's mix. Each part is measured from a nearby object, never as a difference of two
  huge vectors, so a side trip in another galaxy stays exact. Once a flight lands, the
  target object sits exactly at the origin.

## 5. Motion (D-031, D-032, D-125, D-127, D-129)

- **Free zoom.** The wheel, a pinch, the keys or the + and − buttons move L directly. Any
  of these ends a flight. During a flight to, between or back from side trips, the camera
  stops where it is and "Back to path" stays on offer (I-032).
- **Autoplay.**
  - **Pace.** The tour moves at a constant 0.15 decades per second, times the speed
    setting (0.25× to 4×).
  - **Easing (I-012).** Within about ±0.35 decades of a key object the tour slows,
    reaching half speed at the key size. The easing factor is 1 − 0.5·exp(−(d/0.35)²).
    The tour is never sped up anywhere, which is what D-125 requires of the unknown gap.
    Inside the gap there are no key objects, so the tour runs at full pace, except within
    about 0.35 decades of its two ends (the quark limit and the Planck length), where it
    eases as at any key object (to 0.54 of full pace 0.1 decades inside).
  - **Tour lengths (D-129),** measured by driving the controller before easing, as D-129
    specifies: outward from the person, about 178 s; inward, about 233 s, including about
    110 s in the unknown gap. Easing adds time near each key object.
- **Fly-to (I-012).** Between path stops, the flight is a plain zoom lasting between 1.2 s
  and 6 s (the distance divided by 4 decades per second), with smoothstep easing.
- **Flights to and between side trips, and back to the path (I-032).** The camera zooms
  and pans together along the path of van Wijk and Nuij (IEEE InfoVis 2003), with ρ = √2.
  It zooms out far enough to see both ends, moves across, and zooms in. Its duration uses
  the same rule, counting the path's length in equivalent decades. The hyperbolic terms are
  evaluated in log form, so a flight across 62 decades neither overflows nor cancels.
- **Reduced motion (D-091, D-127, I-013).** There is no flight. The view changes at once
  behind a 300 ms fade, and the journey-tape marker glides for 600 ms. The autoplay tour
  still zooms continuously.
- **Frame steps.** Steps are capped at 0.1 s, so the view does not jump after a stalled
  frame. Non-finite input is ignored.

## 6. Appearing and disappearing (D-126, I-012)

- **Opacity** depends only on the object's diameter on screen. An object fades in between
  2 and 6 px, and fades out between 40× and 200× the screen width.
- **Size** is never altered to make something visible.
- **Labels (I-034)** go on path objects between 10 px and 1.6 screen widths across, and on
  every visible side-trip hotspot up to 1.6 screen widths across (in practice from about
  2 px, where the object starts to fade in).

## 7. Display of numbers (D-035, D-036, D-066)

- **Scientific readout (I-035).** At most two significant figures (trailing zeros are
  dropped, so 10⁷ m reads "1 × 10⁷ m") and a superscript exponent, for example 4.2 × 10⁷ m.
- **Human readout (I-035).** At most three significant figures.
  - Below 10⁻³⁰ m, scientific notation (smaller than the smallest SI prefix).
  - SI prefixes from quecto to kilo, then kilometres up to 10⁷ km.
  - Then astronomical units up to 0.1 light-year, then light-years, million ly and
    billion ly.
  - Parsecs (pc, kpc, Mpc) are shown alongside at astronomical scales.
  - Below a kilometre, a value that rounds to 1,000 moves up to the next prefix
    (999.9 m reads "1 km"), and the light-year bands work the same way (999,999.9 ly reads
    "1 million ly"). Kilometres and astronomical units can read 1,000 or more, for example
    "1,000 km" or "1,000 au".
- **Object labels** give sizes in the human form with at most two significant figures, and
  the Planck-length marker with four (its relative uncertainty is about 10⁻⁵, D-066).
- **Invalid lengths** show a dash, never zero.

## Open points for the owner

1. **C-3: 1% everywhere versus 3D perspective.** Choose: (a) 1% at the focus depth in the
   central circle only, (b) a narrower field of view and less tilt, or (c) a flat
   orthographic projection.
2. **D-120: levels drawn.** The prototype draws every object whose opacity is above zero.
   It has not been limited to the current scale level and its neighbours. Benchmarks on
   the owner's own devices (D-171) will show whether the limit is needed.
3. **Benchmarks (D-123, D-124, D-171).** No device measurements exist yet. D-171 says the
   owner names the exact computer and phone models before the prototype starts. They have
   not been named, so the prototype was built without them.
