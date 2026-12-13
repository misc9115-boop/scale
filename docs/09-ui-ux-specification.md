# 9. UI/UX Specification

**Status: draft for owner approval (D-154, D-157 step 1, D-162).** This document collects
everything already decided about what users see and do, and lists what is not decided yet.

How to read it:

- **Approved** statements cite the decision that settled them (D-xxx).
- **Prototype** statements describe what build step 2 does today. Where the decision log
  did not fix a detail, the prototype's choice is an inferred decision (I-xxx in
  `inferred-decisions.md`), still pending owner review.
- **Open** items are numbered questions (UX-Q-nn), collected in section 12. Each has
  options and a recommendation. **A recommendation is not a decision.** Nothing in
  section 12 applies until the owner answers it.

Accessibility is summarised here only where it shapes the interface. The full mapping is
document 10, Accessibility Requirements. Wording rules for science text are document 4,
Scientific Accuracy Standards (D-071).

## 1. Principles

- **Exploration first.** The world is the interface. Deep explanations are one step away,
  never in the way (D-001).
- **For the curious public.** Teens and adults with no assumed science background (D-002).
  The interface never assumes the user knows scientific notation; a plain readout sits
  beside it (D-035, D-036).
- **Cinematic world, calm instrument.** The camera and environments are film-like; labels
  and data are precise and calm (D-007). The overlay is a minimal "scientific instrument":
  thin lines, small precise type, translucent panels (D-087).
- **Honest at every step.** Every visual shows its provenance (D-008), every value its
  uncertainty and source (D-013, D-050), and no value shows more digits than its
  uncertainty supports (D-066). True scale is never faked (D-044, D-126).
- **Context, not specimens.** Objects appear in their surroundings, not on blank
  backgrounds (D-013). Comparison mode is the one place objects stand side by side (D-015).

## 2. Platforms, screens and input

| Topic | Status | Specification |
| --- | --- | --- |
| Devices | Approved | Desktop browsers and phones or tablets with touch (D-010). Classroom displays and VR/AR are out of scope. |
| Graphics | Approved | Any device with WebGL 2 is supported (D-123). |
| Install and offline | Approved | Installable on phones; the app, data, captions and narration work offline; imagery is cached as viewed (D-115). |
| Quality | Approved | Automatic quality levels, with a manual override (D-094). |
| Theme | Approved | Dark interface only (D-089). |
| Language | Approved | English for Version 1.0; texts are stored so they can be translated later (D-048). |
| Panel layout switch | Open | Where the info panel changes from a side panel to a bottom sheet (D-038). See UX-Q-01. |
| Devices without WebGL 2 | Open | What they are shown. See UX-Q-22. |

**Input (approved):** free zoom by scroll wheel, pinch and keys (D-031). The camera angle
is fixed by the path; users cannot rotate it (D-033).

**Prototype:** `+`/`=` and `-`/`_` zoom by 0.25 decades; the arrow keys by 0.25, or 1 decade
with Shift. Keys are ignored while a text field has focus or a Ctrl, Meta or Alt
combination is held. Zoom in and zoom out buttons exist for pointer and touch users.

**Open:** whether users can drag to pan the view (UX-Q-11).

## 3. Screen layout

The 3D scene fills the whole screen. The overlay sits on top of it. On every screen size,
the scene stays visible while panels are open (D-038).

Elements the overlay must contain (approved):

| Element | Decision |
| --- | --- |
| Field-of-view readout in scientific notation | D-035 |
| Scale bar | D-035 |
| Journey tape from Planck length to observable universe, with position marker and a tick per object | D-035, D-168 |
| Labels for key objects, others on hover or tap | D-037, D-169 |
| Side-trip hotspot markers and a way back to the path | D-034 |
| Zoom controls, autoplay and speed control | D-031, D-032 |
| Visible pause/mute control for sound | D-093 |
| Manual reduced-motion toggle | D-091 |
| Manual quality override | D-094 |
| Observed / present-day toggle | D-030 |
| Uncertainty range outlines toggle | D-042 |
| Info panel: side panel on desktop, bottom sheet on phones | D-038 |
| Captions for narration | D-080, D-099 |
| Brief notice when the provenance type changes | D-039 |
| Entry to comparison mode | D-015, D-083 |
| Entry to the About, Glossary and Credits pages | D-073, D-078, D-101 |

**Prototype layout:** readout at the top left; scale bar, zoom and autoplay controls, and
the journey tape along the bottom. A "prototype" badge marks build step 2 (D-157). The
badge is removed before Version 1.0.

**Open:** the final position of each region (UX-Q-02), where the toggles and settings live
(UX-Q-03), and how users reach the pages (UX-Q-04).

## 4. Scale indicators

### 4.1 Field-of-view readout

- **Approved:** the current field-of-view width in scientific notation (D-035). SI units
  with adaptive prefixes, plus au, light-years and parsecs at astronomical scales; the
  metre equivalent is always available; no imperial units (D-036). No familiar-comparison
  text line (D-035).
- **Prototype (I-035):** two lines. The scientific line shows 2 significant figures in
  metres (for example "1.2 × 10⁻⁹ m"). The plain line shows 3 significant figures with an
  adaptive unit: kilometres up to 10⁷ km, astronomical units up to 0.1 light-year, then
  light-years, then millions and billions of light-years. From 0.1 light-year up, the
  parsec equivalent (pc, kpc, Mpc) follows on the same line, for example
  "4.24 ly · 1.30 pc". Below 10⁻³⁰ m the plain line also uses scientific notation.
- **Open:** whether parsecs stay in the readout (UX-Q-05).

### 4.2 Scale bar

- **Approved:** a scale bar (D-035).
- **Prototype:** a horizontal line whose length is a round value (1, 2 or 5 × a power of
  ten), labelled with that value in the plain unit.

### 4.3 Journey tape

- **Approved:** a tape from the Planck length to the observable universe with a marker for
  the current position (D-035). Every object is a small tick; tapping a tick flies there
  (D-168). There is no separate browse panel (D-168). The unknown gap is clearly marked
  (D-020).
- **Prototype:** decade marks; ticks for path stops and side trips; the unknown region
  shaded. In reduced-motion mode the marker glides for 600 ms while the view jumps behind
  a 300 ms fade (I-013).
- **Known issue:** ticks crowd together where many objects share a decade. How crowded
  ticks are shown is open (UX-Q-08).

## 5. Objects in the scene

### 5.1 Labels

- **Approved:** the key object or objects at each scale are labelled automatically; others
  on hover or tap (D-037). Labels sit beside their objects with thin leader lines and move
  to avoid overlapping (D-169).
- **Prototype (I-034):** path objects are labelled from 10 px to 1.6 screen widths across;
  at most 14 labels at once. Labels clip on narrow screens (known issue).

### 5.2 Hotspots, side trips and the return to the path

- **Approved:** side trips start from visible hotspot markers at each scale, with a way to
  return to the path (D-014, D-034).
- **Prototype (I-032, I-034):** side trips get a hotspot whenever they are visible, up to
  1.6 screen widths across. Flights follow the van Wijk and Nuij (2003) zoom-and-pan path.
  A "Back to path" button appears whenever the view is off the path.
- **Open:** hotspot appearance (UX-Q-10).

### 5.3 Appearing, disappearing and changing representation

- **Approved:** objects fade in when a few pixels across and fade out when much larger than
  the screen; sizes are always true (D-126). When an object's representation changes, it
  crossfades smoothly, with a brief visible notice whenever the provenance type changes
  (D-039).
- **Prototype (I-012):** fade in from 2 to 6 px; fade out between 40× and 200× the screen
  width.
- **Open:** how the provenance notice looks and how long it stays (UX-Q-09).

### 5.4 Knowledge status and provenance in the scene

- **Approved:** theoretical, unmeasured or uncertain regions get a distinct visual treatment
  (D-006). Hypothetical objects carry a status label (Inferred, Hypothesis, Disputed) and a
  distinct visual treatment (D-024). Every image or model states whether it is a real
  observation, a scientific reconstruction or an artistic interpretation (D-008).
  Generated star and galaxy fill is visibly labelled as generated (D-029).
- **Open:** what the distinct treatment and labels look like (UX-Q-07).

### 5.5 The unknown gap and the horizon

- **Approved:** the roughly 16 orders of magnitude between the quark limit and the Planck
  length are crossed at the normal pace and never skipped or sped up (D-020, D-032,
  D-125). They are shown as dark space with scale markers and occasional explanatory text;
  nothing speculative is drawn (D-041). There are 3–4 notes at key thresholds, worded by
  the wording guide (D-166, D-071). The outward journey ends at a labelled horizon showing
  the measured cosmic microwave background map, explained as the limit of what can be seen
  (D-022, D-100).
- **Prototype:** a gap notice appears while the view is inside the unknown region. The
  final note texts are not written yet; they come with the path content.

### 5.6 Atmosphere and atoms

- **Approved:** the atmosphere is scenery only, with no labels or info panel (D-043). Atoms
  are shown as electron probability clouds; Bohr and other models only when labelled as
  simplified or historical (D-040).

## 6. Motion and navigation

- **Approved:**
  - Free zoom plus an optional autoplay that flies the path and can be paused or taken
    over at any time (D-031).
  - Users can change the zoom speed anywhere (D-032). Speed is constant in orders of
    magnitude per second, multiplied by the speed control (D-125).
  - Autoplay eases gently around key objects (D-125). One shared speed: outward about
    3 minutes, inward about 3 minutes 50 seconds, of which the unknown gap is about
    1 minute 50 seconds (D-129).
  - Two guided tours in Version 1.0, one inward and one outward, following the main paths
    (D-009, D-075).
  - Travel to distant objects is a fast flight through the intervening scales (D-127).
  - With reduced motion (the device setting or a manual toggle), flights become short
    fades and gentle steps, and every feature stays usable (D-091, D-127).
- **Prototype:**
  - Autoplay slows to half speed within about ±0.35 decades of a key object. Fly-to takes
    1.2–6 s, at 4 decades per second (I-012).
  - The focus holds on each stop for 30% of the interval either side and glides between
    stops on a smoothstep curve (I-033).
  - In reduced-motion mode the autoplay tour still zooms continuously (I-013).
- **Open:** whether the info panel pauses autoplay (UX-Q-12).

## 7. Info panel

### 7.1 Form

- **Approved:** a side panel on desktop and a bottom sheet on phones; the scene stays
  visible (D-038).
- **Open:** the switch point (UX-Q-01), what opens the panel (UX-Q-12), and the bottom
  sheet's states (UX-Q-15).

### 7.2 Content, in order of the decisions

| Part | Decision |
| --- | --- |
| Object name, and whether it is a specific individual or a representative type | D-046 |
| Headline size with its definition named; alternative definitions and their sources | D-028, D-052 |
| Uncertainty: ±, asymmetric, range or upper limit; variation range and conditions | D-050, D-059 |
| Boundary type (Sharp, Convention-defined, Model-defined, Unknown) with a short explanation | D-058 |
| Knowledge status label | D-054 |
| Provenance label for each visual | D-008 |
| Explanation sections: What it is, How big, How we know, Why it matters | D-055 |
| Level switch: beginner, intermediate, advanced; the default level is chosen once and remembered on the device | D-003, D-074 |
| Rounded values at beginner level; full precision with uncertainty at advanced level | D-066 |
| Formulas and short worked calculations at advanced level only | D-076 |
| "Common misconception" note where a documented misconception exists | D-077 |
| Marked glossary terms with a short definition on tap | D-078 |
| Short discovery and measurement history, cited | D-056 |
| Debated science: the consensus first, then competing positions with citations | D-070 |
| Related concepts and calculated "similar in size" objects from other categories | D-086 |
| Curated "learn more" links to reputable sources | D-079 |
| Short citations in the panel (for example "Tully et al., 2014", linked), full references in a Sources section | D-134 |
| "Add to comparison" button | D-083 |
| "Report an error" link that opens a pre-filled issue on the public repository | D-104 |
| A brief note on AI assistance and the checking process | D-073 |
| The cosmological model named where it matters (Planck 2018 ΛCDM), with the Hubble tension at advanced level | D-122 |

The last-checked date and checker are **not** shown (D-068).

- **Open:** the form of the level switch (UX-Q-13) and where sharing sits (UX-Q-19).

## 8. Comparison mode

- **Approved:**
  - A separate mode for side-by-side views; the main world stays contextual (D-015).
  - Up to 5 objects at once (D-082).
  - Objects are added from any info panel ("Add to comparison"), from a search box that
    exists only in comparison mode, or from a few curated starter comparisons (D-081,
    D-083).
  - Always true scale. Objects too small to see get a locator marker, and one tap animates
    the zoom between them (D-044).
  - Minimum and maximum range outlines show in comparison mode (D-042).
  - Each comparison has a shareable link (D-084).
- **Open:** the layout on phones and desktop (UX-Q-16).

## 9. Sound, narration and captions

- **Approved:**
  - Ambient music and soft interface sounds, on by default, starting at the first tap as
    browsers require, with a visible pause/mute control (D-093).
  - Music is CC0 or CC BY only, credited in a credits file (D-101).
  - Tour narration is Kokoro-82M, pre-recorded, with captions (D-080, D-099).
- **Open:** caption placement and style (UX-Q-17), and which events make interface sounds
  (UX-Q-18).

## 10. Other screens and states

| Screen or state | Status | Specification |
| --- | --- | --- |
| First visit | Approved | A short, skippable cinematic opening that settles on the human, then light hints on how to zoom (D-045). Length and hint content are open (UX-Q-14). |
| About page | Approved | States the AI assistance and the checking process (D-073). |
| Glossary page | Approved | The full glossary (D-078). |
| Credits | Approved | Every third-party asset with its licence and credit line (D-101, D-135). |
| Shareable links | Approved | Every view (scale, object or comparison) has a link that reopens exactly that view (D-084). The link format is document 8. |
| Accounts | Approved | None; preferences stay on the device (D-103). |
| Loading | Open | UX-Q-23. |
| Offline, image not cached | Open | UX-Q-24. |
| No WebGL 2 | Open | UX-Q-22. |

Not in Version 1.0: general search (D-081), favourites and history (D-085), interactive
demos, quizzes and classroom materials (D-079), VR and AR (D-010).

## 11. Visual language

### 11.1 Colour

The approved palette is "Deep Space Neutral" (D-088). Contrast ratios below are calculated
with the WCAG 2.2 formula. WCAG AA (D-092) requires 4.5:1 for normal text, 3:1 for large
text (at least 24 px, or about 18.7 px bold), and 3:1 for interface component boundaries and
meaningful graphics (success criteria 1.4.3 and 1.4.11).

| Role | Colour | On near-black #0B0E14 | On cool grey #2A3140 |
| --- | --- | --- | --- |
| Background | near-black #0B0E14 | — | 1.48:1 |
| Surface | cool grey #2A3140 | 1.48:1 | — |
| Text | off-white #E8ECF2 | 16.29:1 | 10.99:1 |
| Accent | cyan #4FD1E8 | 10.69:1 | 7.21:1 |

What follows from the numbers:

- Off-white text and cyan pass AA on both palette backgrounds, for any text size.
- Cool grey on near-black (1.48:1) **fails** both text and non-text contrast. Grey can be a
  surface or a decoration, but not text, an icon, or the only visible edge of a control.
- **Prototype:** secondary text uses #A7B0BE, which is not in D-088. It measures 8.83:1 on
  near-black and 5.95:1 on cool grey. See UX-Q-06.

### 11.2 Translucent panels over the scene

Panels are translucent (D-087), so their contrast depends on what is behind them. The
worst case is a bright scene (for example a sunlit cloud or the Sun). With pure white
behind a near-black panel, calculated by blending in sRGB as browsers do by default:

| Panel opacity | Off-white text | #A7B0BE text | Cyan |
| --- | --- | --- | --- |
| 60% | 4.30:1 (fails) | 2.33:1 (fails) | 2.82:1 (fails) |
| 72% (prototype) | 6.70:1 | 3.63:1 (fails) | 4.39:1 (fails for normal text) |
| 80% | 9.03:1 | 4.89:1 | 5.92:1 |
| 90% | 12.80:1 | 6.94:1 | 8.40:1 |

At 80% opacity or more, every palette text colour passes AA over any scene. The prototype's
72% fails for secondary text and small cyan text over bright scenes. See UX-Q-06.

### 11.3 Typography

- **Approved:** Inter (SIL Open Font License), using its tabular digits (D-090, D-170).
- **Prototype:** 11 px for small labels, 13 px for controls, 22 px for the main readout.
- **Open:** the type scale (UX-Q-05).

### 11.4 Lines, shapes and icons

- **Approved:** thin lines, small precise type, translucent panels (D-087).
- **Prototype:** 1 px borders at 18% off-white; buttons with an accent border on hover and
  an accent inset ring on focus.

## 12. Open questions for the owner

Each question has options and a recommendation. **The recommendation is not adopted until
the owner approves it.** "WCAG" means WCAG 2.2, which D-092 requires at Level AA.

### Layout

**UX-Q-01. Where does the info panel switch from side panel to bottom sheet? (D-038)**
(a) Below 768 CSS px of width. (b) By device type (touch screen means bottom sheet).
(c) Portrait orientation means bottom sheet.
*Recommendation: (a).* Width is what decides whether a side panel leaves the scene
visible; a touch laptop or a landscape tablet has room for a side panel.

**UX-Q-02. Where does each overlay region sit?**
(a) Keep the prototype layout: readout top left; scale bar, controls and journey tape
along the bottom; info panel on the right on desktop. (b) Journey tape vertical along one
side, so it reads as "up and down" the scale.
*Recommendation: (a).* A horizontal tape fits phones in portrait and keeps the right side
free for the panel. (b) is worth a mock-up if the owner likes the idea.

**UX-Q-03. Where do the toggles live? (D-030, D-042, D-074, D-091, D-094)**
(a) One settings panel behind a gear button, holding the default level, reduced motion,
quality, observed / present-day and uncertainty outlines. The mute control stays visible
on screen (D-093). (b) All toggles visible on screen.
*Recommendation: (a).* It keeps the instrument minimal (D-087); D-093 requires only the
mute control to be visible.

**UX-Q-04. How do users reach About, Glossary and Credits? (D-073, D-078, D-101)**
(a) A menu button opens a short list; each page opens over the scene, which pauses.
(b) Links in a footer line.
*Recommendation: (a).* A footer line competes with the journey tape at the bottom.

### Type and colour

**UX-Q-05. Type scale, and when parsecs appear. (D-036, D-087, D-090)**
Type: (a) minimum 12 px anywhere, 15 px for panel body text, 22 px for the main readout.
(b) Keep the prototype sizes (11 / 13 / 22 px).
Parsecs: (c) keep the prototype: beside light-years from 0.1 light-year up. (d) Only in the
info panel, never in the readout.
*Recommendation: (a) and (d).* WCAG sets no minimum size, but 11 px is hard to read on
phones, and a body text size of 15 px suits long explanations. Showing parsecs only in the
panel keeps the readout to one unit for the public audience (D-002) while still offering
them (D-036).

**UX-Q-06. Secondary text colour and panel opacity. (D-087, D-088, D-092)**
(a) Add #A7B0BE to the palette as secondary text, and make panels at least 80% opaque
(section 11.2). (b) Use only off-white text, and keep 72% panels.
*Recommendation: (a).* At 80% every palette text colour passes AA over any scene; at 72%
secondary text fails over bright scenes.

**UX-Q-07. What does the "distinct visual treatment" look like? (D-006, D-008, D-024, D-029, D-054)**
(a) Text badges with a small icon and a word (for example "Hypothesis",
"Reconstruction"), in palette colours only, plus a dashed outline in the scene for
Inferred, Hypothesis and Disputed objects. (b) A colour per status.
*Recommendation: (a).* WCAG 1.4.1 forbids colour as the only way to convey information,
and the palette has a single accent colour.

### Scene and navigation

**UX-Q-08. Crowded journey-tape ticks. (D-168)**
(a) Ticks that would overlap merge into one, which opens a short list on tap. (b) The tape
magnifies around the pointer or finger. (c) Leave as is.
*Recommendation: (a).* It keeps every object reachable with targets large enough for
touch.

**UX-Q-09. Provenance-change notice. (D-039)**
(a) A one-line notice under the readout ("Now showing: scientific reconstruction") for
about 3 seconds, also announced to screen readers. (b) A badge on the object's label.
*Recommendation: (a).* It is visible however many labels are on screen.

**UX-Q-10. Hotspot marker. (D-034)**
(a) A small cyan ring with a 24 × 24 px minimum target, pulsing once when it first
appears (not in reduced-motion mode). (b) A cyan dot with no animation.
*Recommendation: (a).* 24 px is WCAG's minimum target size (2.5.8); a single pulse draws
attention without constant motion.

**UX-Q-11. Can users drag to pan? (D-033)**
(a) No: the view stays centred on the path or the chosen side trip; hotspots and the tape
are the ways to move sideways. (b) Yes, within the current scale, with a "Back to path"
return.
*Recommendation: (a).* D-033 fixes the camera to the path, and the 1% guarantee holds in
the central circle (D-179), so keeping the object of interest centred keeps sizes honest.

**UX-Q-12. Opening the info panel, and autoplay. (D-031, D-037, D-038)**
(a) Tapping or clicking a label or an object opens its panel. Opening a panel pauses
autoplay; a "Resume tour" button continues it. (b) Panels open without pausing; the tour
carries on underneath.
*Recommendation: (a).* A panel is for reading, and a moving scene behind it competes for
attention.

**UX-Q-13. Level switch. (D-003, D-074)**
(a) A three-part segmented control (Beginner / Intermediate / Advanced) at the top of the
panel; the first choice also becomes the remembered default. (b) A drop-down.
*Recommendation: (a).* All three choices are visible and one tap away.

**UX-Q-14. First visit. (D-045)**
(a) An opening of at most 15 seconds, with a visible Skip button (Escape also skips), then
hints that disappear after the first zoom. (b) Another length.
*Recommendation: (a).* WCAG 2.2.2 requires a way to stop moving content that lasts more
than 5 seconds; the Skip button covers it.

**UX-Q-15. Bottom sheet states on phones. (D-038)**
(a) Three states: peek (name, size and status), half height, full height. Dragging moves
between them, and buttons do the same for users who cannot drag. (b) Two states, half and
full.
*Recommendation: (a).* Peek keeps most of the scene visible. WCAG 2.5.7 requires a
non-dragging alternative.

**UX-Q-16. Comparison layout. (D-015, D-044, D-082)**
(a) Objects in one row at true scale, largest on the right; on phones the row scrolls
sideways. (b) A grid of separate views, each scaled on its own.
*Recommendation: (a).* (b) breaks D-044's "always true scale".

### Sound, captions and sharing

**UX-Q-17. Captions. (D-080, D-099)**
(a) Bottom centre above the journey tape, at least 16 px, on an 80% opaque near-black box,
at most two lines. (b) Top of the screen.
*Recommendation: (a).* It is the conventional place for captions, and the opacity follows
section 11.2.

**UX-Q-18. Which events make interface sounds? (D-093)**
(a) Only button presses and arrival at a path stop, quietly. (b) Also label hover and
crossing each decade.
*Recommendation: (a).* "Soft interface sounds" suggests few; frequent sounds tire quickly.

**UX-Q-19. Where is sharing? (D-084)**
(a) A share button in each info panel and in comparison mode, plus "Share this view" in
the menu. (b) Only in the menu.
*Recommendation: (a).* Sharing a specific object is likely the common case.

### Accessibility and system states

**UX-Q-20. Screen-reader access to the scene. (D-092)**
(a) The scene itself is hidden from screen readers. The current view is announced
politely when the view settles (field of view and the labelled objects), and every object
is reachable as a button on the journey tape and in the label list. (b) Announce
continuously while zooming.
*Recommendation: (a).* Continuous announcements would be unusable; WCAG 1.1.1 asks for a
text alternative, not a live commentary.

**UX-Q-21. Touch target size. (D-092)**
(a) At least 44 × 44 px for primary controls on touch screens, and at least 24 × 24 px
everywhere (WCAG 2.5.8). (b) 24 × 24 px everywhere.
*Recommendation: (a).* 24 px is the AA minimum; 44 px is easier on phones for the main
controls.

**UX-Q-22. Devices without WebGL 2. (D-123)**
(a) A plain page explaining that the device's browser lacks WebGL 2, suggesting an update,
with links to the About and Glossary pages. (b) A reduced 2D version.
*Recommendation: (a).* A 2D version is a new feature, which this document cannot add.

**UX-Q-23. Loading. (D-087)**
(a) A thin cyan progress line at the top with the text "Loading" for screen readers; the
first-visit opening starts when the scene is ready. (b) A full loading screen.
*Recommendation: (a).* It matches the instrument style.

**UX-Q-24. Offline, image not cached. (D-115)**
(a) The object is drawn without that image, with a one-line note ("Image not available
offline"). (b) A placeholder graphic.
*Recommendation: (a).* A placeholder could be mistaken for the real image, which D-008's
provenance rule tries to prevent.

## 13. What the prototype does not have yet

The prototype (build step 2) covers the scale indicators, zoom, autoplay, speed, reduced
motion, labels, hotspots, flights and the journey tape. It does not yet have: the info
panel, comparison mode, sound and narration, the first-visit opening, settings, the About,
Glossary and Credits pages, sharing, offline install, provenance and status treatments,
quality levels, and the observed / present-day toggle. These arrive in build steps 3 to 6
(D-157).
