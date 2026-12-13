# 9. UI/UX Specification

**Status: draft for owner approval (D-154, D-157 step 1, D-162). All 24 questions in
section 12 are answered: the owner accepted every recommendation on 2026-12-13 (D-188).
Some details of the full recommendations were not in the summary the owner saw; they await
the owner's confirmation (see section 12).**
This document collects everything decided about what users see and do.

How to read it:

- **Approved** statements cite the decision that settled them (D-xxx).
- **Prototype** statements describe what the build step 2 code does today. They are not
  decisions. A few are recorded as inferred decisions (I-xxx in `inferred-decisions.md`,
  pending owner review) and cited where they are; most are not recorded at all. Where a
  D-188 answer differs (for example parsecs in the readout, the 72% panels, 10–11 px
  text, cool-grey graphics), the prototype is to be changed.
- **Approved (D-188)** items point to a numbered question (UX-Q-nn) in section 12. Each
  question lists the options that were offered; the owner accepted the recommended option
  of every question (D-188).

Accessibility is summarised here only where it shapes the interface. The full mapping is
document 10, Accessibility Requirements. Wording rules for science text are document 4,
Scientific Accuracy Standards (D-071).

## 1. Principles

- **Exploration first.** Deep scientific explanations are always one step away (D-001).
- **For the curious public:** teens and adults with no assumed science background (D-002).
- **Cinematic world, calm instrument.** A film-like camera and believable environments;
  labels and data stay precise and calm (D-007). The overlay is a minimal "scientific
  instrument": thin lines, small precise type, translucent panels (D-087).
- **Honest at every step.** Every visual states its provenance (D-008), every value is
  sourced with its uncertainty and ranges (D-013), and no value shows more digits than its
  uncertainty supports (D-066).
- **True scale, within stated limits.** Comparisons are always at true scale (D-044) and
  sizes are always true (D-126). On screen, an object's size matches its headline value
  within 1% at the focus depth inside the central circle (D-121, D-179). Toward the
  screen edges, and off the focus plane, perspective makes sizes differ: up to about 7%
  larger in the corners of square screens (C-3).
- **Context, not specimens.** Objects appear in context, not floating on blank backgrounds
  (D-013). Comparison mode is the separate place for side-by-side views (D-015).

## 2. Platforms, screens and input

| Topic | Status | Specification |
| --- | --- | --- |
| Devices | Approved | Desktop browsers and phones or tablets with touch (D-010). Classroom displays and VR/AR are out of scope. |
| Browsers tested | Approved | The latest two versions of Chrome, Edge, Firefox, Safari (macOS and iOS) and Samsung Internet (D-150). Today CI runs Chromium only (I-006). |
| Graphics | Approved | Any device with WebGL 2 is supported (D-123). |
| Performance | Approved | 60 frames per second on desktop, 30+ on mid-range phones from about 2021, with automatic quality reduction (D-123). The owner's iPhone 14 Pro Max only partly tests the phone target, which the owner accepts (D-185, D-186). |
| Install and offline | Approved | Installable on phones; the app, data, captions and narration work offline; imagery is cached as viewed (D-115). |
| Quality | Approved | Automatic quality levels based on device performance, with a manual override (D-094). |
| Theme | Approved | Dark interface only (D-089). |
| Language | Approved | English for Version 1.0; texts are stored so they can be translated later (D-048). |
| Name | Approved | "Cosmic Scale" is the working name; a name and trademark search comes before public launch (D-148). |
| Panel layout switch | Approved (D-188) | Where the info panel changes from a side panel to a bottom sheet (D-038). See UX-Q-01. |
| Devices without WebGL 2 | Approved (D-188) | See UX-Q-22. |

**Input (approved):** free zoom by scroll wheel, pinch and keys (D-031). The viewing angle
is fixed by the path; users cannot rotate the camera (D-033).

**Prototype:**

- `+` and `=` zoom in, `-` and `_` zoom out, by 0.25 decades. The Up and Down arrow keys
  zoom by 0.25 decades, or 1 decade with Shift.
- Keys are ignored while focus is in an input, select or text-area element (the speed
  selector and the reduced-motion checkbox included), and whenever Ctrl, Meta or Alt is
  held.
- On-screen "Zoom in" and "Zoom out" buttons step by 0.5 decades. D-031 does not mention
  buttons; they give pointer and touch users a way to zoom without scrolling or pinching.

**Approved (D-188):** no dragging to move the view sideways (UX-Q-11).

## 3. Screen layout

**Prototype:** the 3D scene fills the whole screen and the overlay sits on top of it. The
readout is at the top left; the scale bar, zoom and autoplay controls and the journey tape
run along the bottom. A "prototype" badge marks build step 2 (D-157).

**Approved:** while the info panel is open, the scene stays visible (D-038).

Elements the overlay must contain (approved):

| Element | Decision |
| --- | --- |
| Field-of-view readout in scientific notation | D-035 |
| Scale bar | D-035 |
| Journey tape from Planck length to observable universe, with position marker and a tick per object | D-035, D-168 |
| Labels for key objects, others on hover or tap | D-037, D-169 |
| Side-trip hotspot markers and a way back to the path | D-034 |
| Autoplay that can be paused or taken over, and a speed control | D-031, D-032 |
| Visible pause/mute control for sound | D-093 |
| Manual reduced-motion toggle | D-091 |
| Manual quality override | D-094 |
| Observed / present-day toggle | D-030 |
| Toggle for uncertainty range outlines | D-042 |
| Info panel: side panel on desktop, bottom sheet on phones | D-038 |
| Captions for narration | D-080, D-099 |
| Brief notice when the provenance type changes | D-039 |
| Comparison mode, reached at least through "Add to comparison" | D-015, D-083 |
| A way to choose between inward paths, once more than one exists (Version 1.0 has one) | D-014, D-019 |
| A way to reach the About page and the glossary page | D-073, D-078 |

**Approved (D-188):** the final position of each region (UX-Q-02), where the toggles and settings live
(UX-Q-03), and how users reach the pages (UX-Q-04).

## 4. Scale indicators

### 4.1 Field-of-view readout

- **Approved:** the current field-of-view width in scientific notation (D-035). SI units
  with adaptive prefixes (nm, µm, km), plus au, light-years and parsecs at astronomical
  scales; the metre equivalent is always available; no imperial units (D-036). No
  familiar-comparison text line (D-035).
- **Prototype:** two lines.
  - The scientific line shows at most 2 significant figures in metres, for example
    "1.2 × 10⁻⁹ m"; trailing zeros are dropped, so 10⁻⁹ m reads "1 × 10⁻⁹ m" (I-035).
  - The plain line shows at most 3 significant figures with an adaptive unit: kilometres
    up to 10⁷ km, astronomical units up to 0.1 light-year, then light-years (I-035), then
    millions and billions of light-years. Below 10⁻³⁰ m it also uses scientific notation
    (I-035).
  - From 0.1 light-year up, the parsec equivalent (pc, kpc, Mpc) follows on the plain
    line, for example "4.24 ly · 1.3 pc".
- **Approved (D-188):** parsecs move to the info panel (UX-Q-05). That the readout keeps
  its plain line awaits the owner's confirmation (see D-188 in the decision log).

### 4.2 Scale bar

- **Approved:** a scale bar (D-035).
- **Prototype:** a horizontal line whose length is a round value (1, 2 or 5 × a power of
  ten) no longer than a quarter of the screen, labelled in the plain unit.

### 4.3 Journey tape

- **Approved:** a tape from the Planck length to the observable universe with a marker for
  the current position (D-035). Every object appears as a small tick; tapping a tick flies
  there (D-168). There is no separate browse panel (D-168). The unknown gap is clearly
  marked (D-020).
- **Prototype:** power-of-ten labels every 5 decades (every 10 on screens up to 600 px
  wide); ticks for path stops (off-white) and side trips (cyan); the unknown region shaded
  with a cool-grey pattern. In reduced-motion mode the marker glides for 600 ms while the
  view jumps behind a 300 ms fade (I-013).
- **Known issues:** ticks crowd together where many objects share a decade (UX-Q-08).
  Each tick's target is 9 px wide, below WCAG's 24 × 24 px minimum; where ticks are close
  together they also miss the spacing exception, so they fail 2.5.8. The unknown
  region's cool-grey pattern is below the 3:1 non-text contrast it needs (section 11.1).

## 5. Objects in the scene

### 5.1 Labels

- **Approved:** the key object or objects at each scale are labelled automatically; others
  on hover or tap (D-037). Labels sit beside their objects with thin leader lines and move
  to avoid overlapping each other (D-169).
- **Prototype (I-034):** path objects are labelled from 10 px to 1.6 screen widths across;
  at most 14 labels at once. **Known issue:** labels clip on narrow screens.

### 5.2 Hotspots, side trips and the return to the path

- **Approved:** side trips start from visible hotspot markers at each scale, with a way to
  return to the path (D-014, D-034).
- **Prototype (I-032, I-034):** side trips get a hotspot whenever they are visible, up to
  1.6 screen widths across. Flights follow the van Wijk and Nuij (2003) zoom-and-pan path.
  A "Back to path" button appears whenever the view is off the path.
- **Approved (D-188):** hotspot appearance (UX-Q-10).

### 5.3 Appearing, disappearing and changing representation

- **Approved:** objects fade in when a few pixels across and fade out when much larger than
  the screen; sizes are always true (D-126). When the representation changes, it
  crossfades smoothly, with a brief visible notice whenever the provenance type changes
  (D-039).
- **Note (not a decision):** the Round 3 notes say these notices will be frequent on the
  inward path, so they should be brief and unobtrusive.
- **Prototype (I-012):** fade in from 2 to 6 px; fade out between 40× and 200× the screen
  width.
- **Approved (D-188):** how the provenance notice looks and how long it stays (UX-Q-09).

### 5.4 Knowledge status and provenance in the scene

- **Approved:**
  - Theoretical, unmeasured or uncertain regions get a distinct visual treatment (D-006).
  - Hypothetical objects carry an explicit status label (Inferred, Hypothesis, Disputed)
    and a distinct visual treatment (D-024).
  - Every image or model visibly states its type: real observation, scientific
    reconstruction, or artistic interpretation (D-008).
  - Generated star and galaxy fill is visibly labelled as generated (D-029).
  - Atoms are shown as electron probability clouds; Bohr and other models only when
    clearly labelled as simplified or historical (D-040).
- **Approved (D-188):** what the distinct treatment and labels look like (UX-Q-07).

### 5.5 The unknown gap and the horizon

- **Approved:**
  - The roughly 16 orders of magnitude between the quark size limit and the Planck length
    are crossed at the same pace as the rest of the zoom, clearly marked as unknown, and
    never skipped or sped up (D-020, D-032, D-125).
  - They are shown as dark space with scale markers and occasional explanatory text;
    nothing speculative is drawn (D-041). There are 3–4 notes at key thresholds, worded by
    the wording guide (D-166, D-071).
  - The outward journey ends at a labelled horizon showing the measured cosmic microwave
    background map, explained as the limit of what can be seen, not an edge of the
    universe (D-022). The map is NASA's WMAP map, credited "NASA/WMAP Science Team"
    (D-100).
- **Prototype:** a notice appears while the view is inside the unknown region, and ring
  markers in cool grey show scale there. The final note texts are not written yet; they
  come with the path content. **Known issue:** the cool-grey rings are below the 3:1
  non-text contrast they need (section 11.1).

### 5.6 Atmosphere and starting site

- **Approved:** the atmosphere is scenery only, with no labels or info panel (D-043). The
  journey starts at the University of Texas at Austin campus, near the UT Tower (D-164).
- **Note (not a decision):** the Round 17 notes say the university's names and logos are
  its trademarks, so the site should not suggest the university endorses it or use its
  branding.

### 5.7 Observed and present-day views

- **Approved:** the default is the universe as observed (light-travel view). A toggle shows
  model-based present-day positions, with an explanation (D-030).
- **Note (not a decision):** the Round 12 notes say present-day values depend on the
  Planck 2018 parameters (D-122) and are labelled as model outputs.

## 6. Motion and navigation

- **Approved:**
  - Free zoom plus an optional autoplay that flies the path cinematically and can be paused
    or taken over at any time (D-031).
  - Users can change the zoom speed anywhere (D-032). Speed is constant in orders of
    magnitude per second, multiplied by the speed control (D-125).
  - Autoplay eases gently around key objects (D-125). One shared speed: outward about
    3 minutes, inward about 3 minutes 50 seconds (the unknown gap about 1 minute
    50 seconds), before easing (D-129).
  - Free exploration by default, with optional guided tours (D-009): two in Version 1.0,
    one inward and one outward, following the main paths (D-075).
  - Travel to distant objects is a fast flight through the intervening scales (D-127).
  - With reduced motion (the device setting or a manual toggle), cinematic flights become
    short fades and gentle steps, and every feature stays usable (D-091). In reduced-motion
    mode, travel is a quick fade with the journey tape animating (D-127).
- **Prototype:**
  - Autoplay slows to half speed within about ±0.35 decades of a key object. Fly-to takes
    1.2–6 s, at 4 decades per second (I-012).
  - The focus holds on each stop for the first and last 30% of the interval between stops
    and glides between them on a smoothstep curve (I-033).
  - In reduced-motion mode the autoplay tour still zooms continuously (I-013).
- **Approved (D-188):** opening the info panel pauses autoplay (UX-Q-12).

## 7. Info panel

### 7.1 Form

- **Approved:** a side panel on desktop and a bottom sheet on phones; the scene stays
  visible (D-038).
- **Approved (D-188):** the switch point (UX-Q-01), what opens the panel (UX-Q-12), and the bottom
  sheet's states (UX-Q-15).

### 7.2 Content

| Part | Decision |
| --- | --- |
| Object name, and whether it is a specific individual or a representative type, shown to users | D-046 |
| One headline value with its definition named; every alternative definition and source | D-028 |
| The headline "characteristic size" for display (full dimensions or shape axes are recorded where known; the panel shows them at intermediate and advanced level, UX-Q-13, D-188; shape axes await the owner's confirmation) | D-052 |
| Numbers, including uncertainty, always in the info panel | D-042 |
| Typical values of representative types always shown with their range | D-065 |
| Boundary type (Sharp, Convention-defined, Model-defined, Unknown) with a short explanation | D-058 |
| Knowledge status label | D-024, D-054 |
| Provenance type of each visual | D-008 |
| Explanation sections at all three levels: What it is, How big, How we know, Why it matters | D-003, D-055 |
| Level switch in every info panel; a default level chosen once and remembered on the device | D-074 |
| Rounded values at beginner level; full precision with uncertainty at advanced level and in sources | D-066 |
| Formulas and short worked calculations at advanced level only | D-076 |
| Labelled "Common misconception" note where a well-documented misconception exists | D-077 |
| Marked glossary terms with a short definition on tap | D-078 |
| Short, cited discovery and measurement history | D-056 |
| Debated science: the consensus where one exists, then competing positions, neutrally, with citations | D-070 |
| Related concepts and calculated "similar in size" objects from other categories | D-086 |
| Curated "learn more" links to reputable sources only | D-079 |
| Short citations (for example "Tully et al., 2014", linked), plus full references in a Sources section | D-134 |
| "Add to comparison" button | D-083 |
| "Report an error" link that opens a pre-filled issue on the public repository | D-104 |
| A brief note on AI assistance and the checking process | D-073 |

**Note (not a decision):** the Round 5 notes say the AI note should describe review
honestly: AI-researched and owner-approved, not expert-reviewed (D-073, D-067).

**Approved:** the last-checked date and checker are not shown (D-068).

- **Approved (D-188):** the form of the level switch (UX-Q-13) and where sharing sits (UX-Q-19).

## 8. Comparison mode

- **Approved:**
  - A separate mode for side-by-side views; the main world stays contextual (D-015).
  - Up to 5 objects at once (D-082).
  - Objects are added from any info panel ("Add to comparison"), from a search box that
    exists only in comparison mode, or from a few curated starter comparisons (D-081,
    D-083).
  - Always true scale. Objects too small to see get a locator marker, and one tap animates
    the zoom between them (D-044).
  - Minimum and maximum range outlines appear in comparison mode, or when the user turns
    them on (D-042).
  - Each comparison has a link that reopens it (D-084).
- **Approved (D-188):** the layout on phones and desktop (UX-Q-16).

## 9. Sound, narration and captions

- **Approved:**
  - Ambient music and soft interface sounds, on by default, starting at the first tap as
    browsers require, with a visible pause/mute control (D-093).
  - Music is CC0 or CC BY only, credited in a credits file (D-101).
  - Tour narration is Kokoro-82M, pre-recorded, with captions (D-080, D-099).
- **Approved (D-188):** caption placement and style (UX-Q-17), and which events make interface sounds
  (UX-Q-18).

## 10. Other screens and states

| Screen or state | Status | Specification |
| --- | --- | --- |
| First visit | Approved | A short, skippable cinematic opening that settles on the human, then light hints on how to zoom (D-045). Length and skipping are decided (UX-Q-14, D-188); the hint wording is not decided yet. |
| About page | Approved | States the AI assistance and the checking process (D-073). |
| Glossary page | Approved | The full glossary (D-078). |
| Credits | Approved in part | Music is credited in a credits file (D-101), and every third-party asset has a licence and credit entry in the manifest (D-114, D-135). Whether users see a credits page, and what it lists: see UX-Q-04 (D-188). |
| Cosmological model | Approved in part | Planck 2018 ΛCDM is named in the app, and the Hubble tension is explained at advanced level (D-122). Where the model is named: see UX-Q-04 (D-188). |
| Shareable links | Approved | Every view (scale, object or comparison) has a link that reopens exactly that view (D-084). The link format is document 8. |
| Accounts | Approved | None; use is anonymous and preferences stay on the device (D-103). |
| Loading | Approved (D-188) | UX-Q-23. |
| Offline, image not cached | Approved (D-188) | UX-Q-24. |
| No WebGL 2 | Prototype | A plain page: "This browser or device does not support WebGL 2, which Cosmic Scale needs." What else it offers: see UX-Q-22 (D-188). |

Not in Version 1.0: general search (D-081), favourites and history (D-085), interactive
demos, quizzes and classroom materials (D-079), VR and AR (D-010).

## 11. Visual language

### 11.1 Colour

The approved palette is "Deep Space Neutral" (D-088). Contrast ratios below are calculated
with the WCAG 2.2 formula. WCAG AA (D-092) requires 4.5:1 for normal text, 3:1 for large
text (at least 24 px, or about 18.7 px bold), and 3:1 for interface component boundaries
and meaningful graphics (success criteria 1.4.3 and 1.4.11).

| Role | Colour | On near-black #0B0E14 | On cool grey #2A3140 |
| --- | --- | --- | --- |
| Background | near-black #0B0E14 | — | 1.48:1 |
| Surface | cool grey #2A3140 | 1.48:1 | — |
| Text | off-white #E8ECF2 | 16.29:1 | 10.99:1 |
| Accent | cyan #4FD1E8 | 10.69:1 | 7.21:1 |

What follows from the numbers:

- Off-white and cyan pass AA on both palette backgrounds, at any text size.
- Cool grey on near-black (1.48:1) is below both the text and the non-text minimum. Grey
  can be a surface or a decoration, but not text, an icon, the only visible edge of a
  control, or a graphic that carries meaning.
- **Prototype:** two meaningful graphics are cool grey on near-black: the unknown region
  on the journey tape (D-020) and the ring markers in the unknown gap (D-041). Both need
  at least 3:1 (see UX-Q-06).
- **Prototype:** secondary text uses #A7B0BE, which is not in D-088. It measures 8.83:1 on
  near-black and 5.95:1 on cool grey. See UX-Q-06.

### 11.2 Text over the scene

Panels are translucent (D-087), so contrast depends on what is behind them. The worst case
is a bright scene, for example a sunlit cloud or the Sun. The tables assume pure white
behind the panel, blended per channel in sRGB as browsers do by default, with each blended
channel rounded to 8 bits. "Below 4.5" fails AA for normal text but still meets the 3:1
for large text; "below 3" fails both.

Near-black panel (#0B0E14) at different opacities:

| Panel opacity | Off-white text | #A7B0BE text | Cyan |
| --- | --- | --- | --- |
| 60% | 4.30:1 (below 4.5) | 2.33:1 (below 3) | 2.82:1 (below 3) |
| 70% (prototype gap notice) | 6.19:1 | 3.36:1 (below 4.5) | 4.06:1 (below 4.5) |
| 72% (prototype object labels) | 6.70:1 | 3.63:1 (below 4.5) | 4.39:1 (below 4.5) |
| 80% | 9.03:1 | 4.89:1 | 5.92:1 |
| 90% | 12.80:1 | 6.94:1 | 8.40:1 |

Prototype control buttons use cool grey (#2A3140) at 85%: 6.82:1 for off-white, 3.70:1
for #A7B0BE (below 4.5) and 4.47:1 for cyan (below 4.5).

**Text with no panel behind it.** In the prototype, the readout, the scale-bar text, the
journey-tape labels, the speed and reduced-motion labels and "Touring…" sit directly on
the scene, as do the prototype badge (a border with no background) and the ring labels in
the unknown gap. Over white, off-white text measures 1.19:1, #A7B0BE 2.19:1 and cyan 1.81:1, all
below 3. This is the larger risk.

At 80% opacity or more, every text colour used passes AA over any scene. See UX-Q-06.

### 11.3 Typography

- **Approved:** one openly licensed sans-serif family with tabular digits (D-090): Inter
  (SIL Open Font License), using its tabular digits (D-170).
- **Prototype:** 10 px for journey-tape labels; 11 px for small labels and the badge; 12 px
  for the scale bar and "Touring…"; 13 px for controls, object names and the plain
  readout; 22 px for the scientific readout (18 px on screens up to 600 px wide).
- **Approved (D-188):** the type scale (UX-Q-05).

### 11.4 Lines, shapes and focus

- **Approved:** thin lines, small precise type, translucent panels (D-087).
- **Prototype:**
  - Object labels have a 1 px border in off-white at 18% (cyan at 50% for side trips), and
    a cyan border on hover and on keyboard focus.
  - Control buttons have a 1 px border in off-white at 15%; the active autoplay button has
    a cyan border. The gap notice and the prototype badge have a solid cool-grey border.
  - Keyboard focus: the control buttons, the speed selector and the reduced-motion checkbox
    show a 2 px cyan outline 2 px outside them. Object labels show their cyan border and
    journey-tape ticks a wider 3 px line, each with the browser's default focus outline.
    The scene shows a 2 px cyan ring inside its edge.

## 12. Questions answered by the owner (D-188)

Each question lists the options offered. On 2026-12-13 the owner was shown a one-line
summary of each recommendation, with a link to this text, and accepted them all (D-188). The
accepted option is marked **Approved (D-188)**; the sentence after it is the reason given
with the recommendation, not part of the decision. Details of the full text that the summary
did not show are listed under D-188 in the decision log and await the owner's confirmation. "WCAG" means WCAG 2.2, which D-092 requires at Level AA.

### Layout

**UX-Q-01. Where does the info panel switch from side panel to bottom sheet? (D-038)**
(a) Below 768 CSS px of width. (b) By device type (touch screen means bottom sheet).
(c) Portrait orientation means bottom sheet.
**Approved (D-188): (a).** Width is what decides whether a side panel leaves the scene
visible; a touch laptop or a landscape tablet has room for a side panel.

**UX-Q-02. Where does each overlay region sit?**
(a) Keep the prototype layout: the scene fills the screen; readout top left; scale bar,
controls and journey tape along the bottom; info panel on the right on desktop.
(b) Journey tape vertical along one side, so it reads as "up and down" the scale.
**Approved (D-188): (a).** A horizontal tape fits phones in portrait and keeps the right side
free for the panel.

**UX-Q-03. Where do the toggles live? (D-030, D-042, D-074, D-091, D-094)**
(a) One settings panel behind a gear button, holding the default level, reduced motion,
quality, observed / present-day and uncertainty outlines. The mute control stays visible
on screen (D-093). (b) All toggles visible on screen.
**Approved (D-188): (a).** It keeps the instrument minimal (D-087); D-093 requires only the
mute control to be visible.

**UX-Q-04. Pages: how users reach them, and what they hold. (D-073, D-078, D-101, D-122, D-135)**
Access: (a) a menu button opens a short list; each page opens over the scene, which
pauses. (b) Links in a footer line.
Credits: (c) a Credits page in the app listing every third-party asset with its licence
and credit line, generated from the manifest. (d) Credits only as a file in the
repository and the downloadable dataset.
Cosmological model: (e) named on the About page and in the info panels of objects whose
distances depend on it. (f) Only on the About page.
**Approved (D-188): (a), (c) and (e).** A footer line competes with the journey tape. CC BY
4.0 requires credit in a reasonable manner for the medium, and a page in the app is a
common way to give it. Naming the model where its numbers appear shows which values are model outputs.

### Type and colour

**UX-Q-05. Type scale and the readout's units. (D-035, D-036, D-087, D-090)**
Type: (a) minimum 12 px anywhere, 15 px for panel body text, 22 px for the scientific
readout. (b) Keep the prototype sizes (10 to 22 px, section 11.3).
Readout: (c) keep the prototype's two lines, the plain line with parsecs beside
light-years. (d) Keep the plain line; show parsecs only in the info panel. (e) Scientific
line only, with the metre equivalent on demand.
**Approved (D-188): (a) and (d).** WCAG sets no minimum size, but 10–11 px is hard to read on
phones, and 15 px suits long explanations. The plain line serves an audience with no
assumed science background (D-002); keeping parsecs in the panel keeps the plain line to one
unit while still offering them (D-036).

**UX-Q-06. Secondary text colour, panel opacity and text over the scene. (D-087, D-088, D-092)**
(a) Add #A7B0BE to the palette as secondary text; make panels at least 80% opaque near-black;
give every piece of text that sits on the scene a backing panel of the same kind; draw
meaningful graphics in off-white or cyan, not cool grey (section 11). (b) Use only
off-white text and keep the prototype's panels.
**Approved (D-188): (a).** At 80% every text colour used passes AA over any scene; the
prototype's surfaces and bare text fail over bright scenes.

**UX-Q-07. What does the "distinct visual treatment" look like? (D-006, D-008, D-024, D-029, D-054)**
(a) Text badges with a small icon and a word (for example "Hypothesis",
"Reconstruction"), in palette colours only, plus a dashed outline in the scene for
Inferred, Hypothesis and Disputed objects. (b) A colour per status.
**Approved (D-188): (a).** WCAG 1.4.1 forbids colour as the only way to convey information,
and the palette has a single accent colour.

### Scene and navigation

**UX-Q-08. Crowded journey-tape ticks. (D-168)**
(a) Ticks that would overlap merge into one, which opens a short list on tap; every tick
gets at least a 24 × 24 px target. (b) The tape magnifies around the pointer or finger.
(c) Leave as is.
**Approved (D-188): (a).** It keeps every object reachable with targets that meet WCAG 2.5.8.

**UX-Q-09. Provenance-change notice. (D-039)**
(a) A one-line notice under the readout ("Now showing: scientific reconstruction") for
about 3 seconds, also announced to screen readers. (b) A badge on the object's label.
**Approved (D-188): (a).** It is visible however many labels are on screen, and one line for a
few seconds stays brief and unobtrusive, as the Round 3 notes ask.

**UX-Q-10. Hotspot marker. (D-034)**
(a) A small cyan ring with a 24 × 24 px minimum target, pulsing once when it first
appears (not in reduced-motion mode). (b) A cyan dot with no animation.
**Approved (D-188): (a).** 24 px is WCAG's minimum target size (2.5.8); a single pulse draws
attention without constant motion.

**UX-Q-11. Can users drag to move the view sideways? (D-033)**
(a) No: the view stays centred on the path or on the chosen side trip; hotspots and the
tape are the ways to move sideways. (b) Yes, within the current scale, with a "Back to
path" return.
**Approved (D-188): (a).** D-033 fixes the viewing angle, and the 1% guarantee holds only at
the focus depth in the central circle (D-179), so keeping the object of interest centred keeps its size
honest.

**UX-Q-12. Opening the info panel, and autoplay. (D-031, D-037, D-038)**
(a) Tapping or clicking a label or an object opens its panel. Opening a panel pauses
autoplay; a "Resume tour" button continues it. (b) Panels open without pausing; the tour
carries on underneath.
**Approved (D-188): (a).** A panel is for reading, and a moving scene behind it competes for
attention.

**UX-Q-13. Level switch, and full dimensions. (D-003, D-052, D-074)**
Level switch: (a) a three-part segmented control (Beginner / Intermediate / Advanced) at
the top of the panel; the first choice also becomes the remembered default. (b) A
drop-down.
Dimensions: (c) the panel shows full dimensions or shape axes, where recorded, at
intermediate and advanced level. (d) The panel shows only the headline size.
**Approved (D-188): (a) and (c).** All three levels are visible and one tap away. Showing
recorded dimensions fits D-013's aim of sourced values with their uncertainty and ranges, while the
beginner level stays simple.

**UX-Q-14. First visit. (D-045)**
(a) An opening of at most 15 seconds, with a visible Skip button (Escape also skips), then
hints that disappear after the first zoom. (b) Another length.
**Approved (D-188): (a).** WCAG 2.2.2 requires a way to pause, stop or hide moving content
that starts automatically, lasts more than 5 seconds and is shown alongside other
content; the Skip button covers it.

**UX-Q-15. Bottom sheet states on phones. (D-038)**
(a) Three states: peek (name, size and status), half height, full height. Dragging moves
between them, and buttons do the same for users who cannot drag. (b) Two states, half and
full.
**Approved (D-188): (a).** Peek keeps most of the scene visible. WCAG 2.5.7 requires a way to
do anything done by dragging without dragging.

**UX-Q-16. Comparison layout. (D-015, D-044, D-082)**
(a) Objects in one row at true scale, largest on the right; on phones the row scrolls
sideways. (b) A grid of separate views, each scaled on its own.
**Approved (D-188): (a).** (b) breaks D-044's "always true scale".

### Sound, captions and sharing

**UX-Q-17. Captions. (D-080, D-099)**
(a) Bottom centre above the journey tape, at least 16 px, on an 80% opaque near-black box,
at most two lines. (b) Top of the screen.
**Approved (D-188): (a).** It is the conventional place for captions, and the opacity follows
section 11.2.

**UX-Q-18. Which events make interface sounds? (D-093)**
(a) Only button presses and arrival at a path stop, quietly. (b) Also label hover and
crossing each decade.
**Approved (D-188): (a).** "Soft interface sounds" suggests few; frequent sounds tire quickly.

**UX-Q-19. Where is sharing? (D-084)**
(a) A share button in each info panel and in comparison mode, plus "Share this view" in
the menu. (b) Only in the menu.
**Approved (D-188): (a).** Sharing a specific object is likely the common case.

### Accessibility and system states

**UX-Q-20. Screen-reader access to the scene. (D-092)**
(a) The scene itself is hidden from screen readers. The current view is announced
politely when the view settles (field of view and the labelled objects), and every object
is reachable as a button on the journey tape and in the label list. (b) Announce
continuously while zooming.
**Approved (D-188): (a).** Continuous announcements would be unusable; WCAG 1.1.1 asks for a
text alternative, not a live commentary.

**UX-Q-21. Touch target size. (D-092)**
(a) At least 44 × 44 px for primary controls on touch screens, and at least 24 × 24 px
everywhere (WCAG 2.5.8). (b) 24 × 24 px everywhere.
**Approved (D-188): (a).** 24 px is the AA minimum; 44 px is easier on phones for the main
controls.

**UX-Q-22. Devices without WebGL 2. (D-123)**
(a) Keep the prototype's plain page, and add a suggestion to update the browser and links
to the About and glossary pages. (b) A reduced 2D version.
**Approved (D-188): (a).** A 2D version would be a new feature, which this document cannot add.

**UX-Q-23. Loading. (D-087)**
(a) A thin cyan progress line at the top with the text "Loading" for screen readers; the
first-visit opening starts when the scene is ready. (b) A full loading screen.
**Approved (D-188): (a).** It matches the instrument style.

**UX-Q-24. Offline, image not cached. (D-115)**
(a) The object is drawn without that image, with a one-line note ("Image not available
offline"). (b) A placeholder graphic.
**Approved (D-188): (a).** A placeholder could be mistaken for the real image, which D-008's
provenance rule tries to prevent.

## 13. What the prototype does not have yet

The prototype (build step 2) covers the scale indicators, zoom, autoplay, speed, reduced
motion, labels, hotspots, flights and the journey tape. It does not yet have: the info
panel, comparison mode, sound and narration, the first-visit opening, settings, the About
and glossary pages, credits, sharing, offline install, provenance and status treatments,
quality levels, or the observed / present-day toggle.
D-157 orders the later build steps: outward path (3), inward path (4), panels, education
and comparison (5), audio, accessibility and polish (6). The star and galaxy point budgets
for each quality tier come from the benchmarks of build step 2 (D-124), which the owner
has postponed (D-187).
