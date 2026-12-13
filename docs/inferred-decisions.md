# Inferred decisions (pending owner review)

On 2026-12-13 the owner delegated development overnight (D-176), and later the same day the remaining open items (D-183). Any choice the approved
decisions did not settle was made by the AI agent and recorded here. **None of these is
approved.** For each one the owner can approve it, change it, or replace it with a decision
in `decision-log.md`. Once that happens, the entry is marked with the outcome and the new
D-ID.

Each entry gives the choice, why it was made, and how to reverse it.

## Conflicts that need the owner

| ID | Topic | Situation |
| --- | --- | --- |
| C-1 | Public repository | **Resolved by D-178: the repository stays public.** D-012 and D-112 call for private development. The owner chose the existing repository `misc9115-boop/scale`, which is **public** (D-175). Everything pushed there, decision log included, is readable by anyone. The owner's name was removed from the exported decision log for this reason. Options: make the repository private, or keep it public and amend D-012/D-112. Private repositories on the free plan have limited GitHub Actions minutes, so the $0 budget (D-177) affects this choice. |
| C-2 | Build order | **Decided by the AI under D-183: see I-036 (pending owner review).** D-157 puts "documents approved" before the technical prototype. Development was authorized before the 22 documents (D-162) were written. The prototype (build step 2) was built from the decision log alone. The documents are still to be written. |
| C-3 | 1% scale (D-121) versus 3D perspective (D-033) | **Resolved by D-179: option (a), 1% at the focus depth in the central circle.** D-033 calls for a fully 3D view with depth and parallax, which needs a perspective camera. A perspective camera can show true size only at one depth, the focus plane. Measured with the wider screen direction capped at 30° (I-009): **at the focus depth**, every object inside a central circle is within 1% (I-010). Toward the edges, objects are larger than true: about 3.5% at the longer-edge midpoints on every screen shape, and in the corners about 4.5% on 16:9 screens, 5.5% on 4:3 tablets and up to about 7% on square screens. **Off the focus plane**, objects look larger or smaller with depth, as in any 3D view: on 1920×1080, an object 0.15 view widths up the tilted ground is about 3.6% smaller. In the placeholder scene, the fingertip seen with the person framed is about 7% larger. Tests measure all of this, so none of it is hidden. Options: (a) accept 1% at the focus depth in the central circle only; (b) narrow the field of view and reduce the tilt, which shrinks both errors but flattens the depth; (c) use an orthographic (flat) projection, which is exact everywhere but drops the perspective depth D-033 asks for. |
| C-4 | DCO sign-off (D-147) | **Resolved by D-180: the sign-off applies to human contributors; AI commits carry `Co-Authored-By` and need the owner's merge approval.** D-147 and `LICENSE-CONTENT.md` require a Developer Certificate of Origin sign-off on contributions. A DCO sign-off is a personal legal certification, which an AI agent cannot make. Adding `Signed-off-by` with the owner's name would certify something the owner has not done. Agent commits therefore have no sign-off. Options: the owner signs off when approving each pull request (for example, in the merge commit), or D-147 is amended to cover agent-written code. |
| C-5 | Benchmark devices (D-171) | **Resolved by D-185** (Intel Core i5-6600K with a GeForce GTX 1070; iPhone 14 Pro Max). D-171 says the owner names the exact computer and phone models before the prototype starts. They were not named. The prototype was built anyway as part of the overnight development the owner authorized (D-175, D-176), and no benchmarks have been run. To resolve it, the owner names the devices, and benchmarks follow. |
| C-6 | Owner merge approval (D-180) versus internal auto-merge (D-154) | **Resolved by D-182: option (b).** D-180 says commits written by an AI agent merge only with the owner's approval. D-154 (and I-002, and `CLAUDE.md`) let internal-only changes merge after checks and an independent AI review, without the owner. Almost all code is AI-written, so both cannot hold as written. Options: (a) D-180's owner approval covers every AI-written pull request, internal ones included; (b) D-180's "merge approval" means the standing approval D-154 already gives internal changes, so they still merge after checks and AI review. Until D-182, the interim rule (inferred) was that AI-written internal pull requests were not merged without the owner's approval; D-182 superseded it. |

## Process

| ID | Choice | Why | To reverse |
| --- | --- | --- | --- |
| I-001 | Pull requests are stacked: T-001 → T-002 → T-003, each based on the previous branch. | Each task needs the one before it, and D-153 asks for one branch per task. | None needed. Merge in order. |
| I-002 | **Approved via D-182.** Internal pull requests (scaffold, engine, docs) merge after green CI and an independent AI review. User-visible pull requests (the prototype view) and content stay open for the owner. | This follows D-154 and D-182. | Change D-182. |
| I-003 | **Approved via D-180.** Agent commits carry no DCO `Signed-off-by` line; they carry `Co-Authored-By`. | D-180 limits the DCO sign-off to human contributors. An AI agent cannot make the certification, and signing in the owner's name would be false. | Amend D-180. |
| I-004 | The MIT copyright line reads "The Cosmic Scale contributors". | This keeps personal names out of a public repository (C-1). | Change `LICENSE`. |

## Technology

| ID | Choice | Why | To reverse |
| --- | --- | --- | --- |
| I-005 | TypeScript 6.0.3, not 7. | typescript-eslint 8.75 does not support TypeScript 7 yet. | Upgrade once typescript-eslint supports 7. |
| I-006 | CI end-to-end tests run on Chromium only. The browser matrix in D-150 is a later task. | Chromium is the only browser preinstalled in the build environment. | Add Firefox and WebKit projects to `playwright.config.ts`. |
| I-007 | Exact pinned versions: Vite 8.4.2, React 19.3.1, three.js 0.187.0, @react-three/fiber 9.8.2, Vitest 5.1.2, Playwright 1.63.0. GitHub Actions are pinned by commit SHA. | Reproducible builds and supply-chain safety (D-151). Dependabot proposes updates. | — |

## Engine and rendering (technical details, D-128)

| ID | Choice | Why | To reverse |
| --- | --- | --- | --- |
| I-008 | D-118 "a local value plus a power of ten" is implemented as one float64 number of metres per parent-relative offset. Vectors are summed only below the lowest common ancestor. | A float64 already stores a value with a power-of-two exponent and about 15–16 significant digits. It covers the full 10⁻³⁵ to 10²⁷ m range exactly where it matters, and tests confirm precision at both ends. | Store (mantissa, exponent) pairs if a case appears that float64 cannot handle. |
| I-009 | The wider screen direction always spans 30°: horizontally on landscape screens, vertically on portrait screens. The camera has a fixed 28° tilt. The focus plane is always exactly one screen width across. | A fixed vertical angle made framed objects 2–3% too large on wide screens. A fixed horizontal angle made a portrait phone about 60° tall, with objects at the top edge 15% too tall. Capping the wider direction keeps edge stretch at or below about 3.5% on every screen shape. | Change `MAX_FOV_DEG` and `CAMERA_TILT_DEG` in `src/scale/camera.ts`. Tests guard accuracy. |
| I-010 | **Accepted via D-179** (the owner chose option (a) of C-3, which refers to this circle; the ¼ radius was not discussed separately). **D-121 region:** the 1% guarantee applies **at the focus depth**, inside a circle around the screen centre whose radius is ¼ of the screen's longer side (about 7.6° off the camera axis). Outside the circle, or off the focus plane, sizes differ by the perspective amounts given in C-3. | Perspective makes objects larger away from the centre, and changes their size with depth, so no perspective camera can keep every object within 1%. Inside the circle at the focus depth, tests confirm 1%. Separate tests bound the edge stretch and pin the depth behaviour. | See C-3. |
| I-011 | **Framing:** a key object fills 30% of the screen width when it is "in view". The zoom range ends when the Planck length, or the 8.8 × 10²⁶ m observable universe, fills 30% (D-006, Range). The D-129 tour timings depend on this value. | This makes both ends of the range consistent with every other stop. | Change `FRAMING_FRACTION` in `src/scale/constants.ts`. |
| I-012 | Autoplay easing slows the zoom to half speed within about ±0.35 decades of a key object. Fly-to lasts between 1.2 and 6 s (distance ÷ 4 decades per second). Objects fade in from 2 to 6 px, and fade out between 40× and 200× the screen width. | These are the D-125, D-126 and D-127 wording made concrete. Driven-controller tests confirm the D-129 tour lengths still hold: about 3 min outward, about 3 min 50 s inward, and about 1 min 50 s in the gap. | Constants in `src/scale/zoom.ts` and `src/scale/view.ts`. |
| I-013 | In reduced-motion mode, the journey tape and "Back to path" jump straight to the target behind a 300 ms fade, while the tape marker glides for 600 ms (D-127). **The autoplay tour still zooms continuously in reduced-motion mode.** | D-127 covers travel to distant objects, not the tour. A continuous zoom has no sudden movement. | Disable or slow autoplay when reduced motion is on. |
| I-014 | Objects more than 10,000 view widths from the focus are not drawn. | They are far off screen, and their positions would lose precision in the GPU's 32-bit floats (D-118, D-119). | `CULL_VIEW_UNITS` in `src/scene/CosmicCanvas.tsx`. |
| I-032 | **Flights to side trips (D-127, D-034):** travel to a side trip, between side trips, and back to the path follows the zoom-and-pan path of van Wijk and Nuij, "Smooth and efficient zooming and panning" (IEEE InfoVis 2003), with their trade-off parameter ρ = √2 (the d3 default). It starts from whatever the camera shows at that moment, zooms out far enough to see both ends, moves across, and zooms in. Its duration uses the I-012 rule, counting the path's length in equivalent decades. Flights between path stops stay plain zooms. **If the person zooms during a flight, the camera stops where it is, at that scale, and "Back to path" stays on offer.** A tour started while off the path begins once the camera is back on it. | D-127 asks for "a fast flight through the intervening scales". A zoom alone cannot reach an object that is far away at a similar scale (Earth to the Moon) without the view jumping. Stopping on manual zoom respects D-031: the person can take over at any time. | Change `PAN_ZOOM_RHO` in `src/scale/panzoom.ts`, or the interruption rule in `src/engine/runtime.ts`. |

## Assets

| ID | Choice | Why | To reverse |
| --- | --- | --- | --- |
| I-026 | The asset manifest (D-135) is `assets/manifest.json`. Each entry gives the licence, the credit line and a licence file shipped under `public/licenses/`. A unit test fails if an imported font package is missing from it. The first entry is the Inter typeface (OFL-1.1). | The independent review found that Inter shipped without a licence entry. The fuller manifest and the publishing block come with the Licensing and Attribution Manifest (document 15). | Change the format when document 15 is written. |

## Object dataset (D-113, until the Object Dataset Specification is written)

| ID | Choice | Why | To reverse |
| --- | --- | --- | --- |
| I-020 | Each object is a YAML file, `data/objects/<id>.yaml`, checked against `data/schema/object.schema.json`. | D-113 allows YAML or JSON. YAML is easier for people to read and review. | Convert to JSON. The schema stays the same. |
| I-021 | The Planck length uses a third kind, `scale-marker`, alongside D-046's "individual" and "representative type". It must have the knowledge status "Theoretical scale". | The Planck length is not an object, so neither D-046 kind fits it. D-054 already names markers. | Remove the kind and handle markers some other way. |
| I-022 | An uncertainty can be marked `not-quantified` (with a note) until it has been researched. The validator warns about it but does not fail. | Several draft values have no published uncertainty yet. Making one up would break the rules. | Make it an error before release. |
| I-023 | Every value (the headline, other values and dimensions) has its own `check` block: last-checked date, checker, and how it was checked (`verified-official-page`, `pointer-only` or `unverified-memory`). Anything below verified produces a warning. | D-068 asks for a last-checked date and checker for each value. The grade shows what is still to do. | — |
| I-024 | `placement` (path, role, the stop a side trip branches from) is kept separate from `part_of`. | A side trip is not always part of the stop it branches from. For example, a red blood cell is not part of a skin cell. | — |
| I-025 | Precision rule (D-066): a value may show at most one digit finer than the leading digit of its ± uncertainty (for a range, of its half-width), and an uncertainty figure has at most 2 significant digits. In other words, up to two uncertainty digits, as CODATA does. | This is the usual metrology convention. | Change `uncertaintyStep` in `scripts/data/validate.ts`. |
| I-028 | A value with no ± figure (an upper limit, or an uncertainty not yet quantified) produces a warning if it shows more than 3 significant digits. | D-066 cannot be checked without an uncertainty, so the warning asks a person to look. Four draft values trigger it. | Make it an error, or change the limit. |
| I-029 | Missing D-050, D-058 and D-064 details (method, source date, date retrieved, boundary explanation, headline reason) are warnings, not errors, while the dataset is a draft. | The draft research did not collect them, and inventing them would break the rules. | Make them errors before release (the D-135 publishing block). |
| I-030 | A citation never names Wikipedia. Where the draft citation named it (for example "via Wikipedia"), it now reads "not yet seen directly", and the object's notes say how the reference was found. Values seen only on Wikipedia keep their primary citation and are graded `pointer-only`. A citation that names Wikipedia or Wikidata is an error. | D-063: Wikipedia is a pointer, never a source. | — |
| I-031 | The D-072 checks for broken citation links and DOIs, and cross-checks against external records, are **not yet implemented**. | They need network access in CI and a list of allowed hosts. They will be a separate task. | — |

## Path list (D-165, approved in advance by D-176)

| ID | Choice | Why | To reverse |
| --- | --- | --- | --- |
| I-015 | The draft path list v0.1 has 46 objects: 23 outward, 12 inward and 11 side trips. Its sources and verification grades are in the dataset pull request. | D-165 and D-176. | Edit the list. Every entry is one YAML record. |
| I-016 | The water molecule (≈0.28 nm) is a side trip, not a main-path stop. | It is smaller than the carbon atom's van der Waals diameter (≈0.34 nm), so it would break the size order of the path. | Move it back to the path, after the carbon atom. |
| I-017 | The quark is shown as an upper limit on its **radius**: smaller than 4.3 × 10⁻¹⁹ m (ZEUS 2016). It is drawn as a limit, not a sphere. | The published limit is on the radius. Doubling it into a "diameter" would state something the source does not. | — |
| I-018 | The outer end of the path is the observable universe, 8.8 × 10²⁶ m (particle horizon). The CMB last-scattering surface (≈8.6 × 10²⁶ m) is a separate stop just inside it. | The range end was already approved as 8.8 × 10²⁶ m. | Remove the CMB stop. |
| I-027 | Each object's `part_of` names the smallest listed object that encloses it. Examples: person → campus, Earth → Earth–Moon system, red blood cell → fingertip, E. coli → person, SARS-CoV-2 → Earth, Crab Nebula → Milky Way. The cell nucleus is placed in the epidermis, because corneocytes have no nucleus. | D-049 needs containment for nesting checks and positions. The research draft gave only the stop each side trip branches from. | Edit `part_of` in the object files. |
| I-019 | The starting point is the South Mall lawn, about 120 m south of the Main Building at about 30.2850 N, 97.7394 W (±50 m). | D-164 puts the start on the University of Texas at Austin campus, near the UT Tower. The spot is an estimate and **has not been checked against imagery**. The USGS map services cannot be reached from the build environment. | Pick a different spot. |

## Engine details recorded with the Math and Rendering Specification (D-128)

| ID | Choice | Why | To reverse |
| --- | --- | --- | --- |
| I-033 | **Focus glide:** between two path stops the focus holds on the smaller stop for the first 30% of the interval (in log view width), holds on the larger stop for the last 30%, and glides between them on a smoothstep curve. | The object being looked at stays centred while it fills the view, and the glide has no sudden start or stop. | `pathFocus` in `src/scale/focus.ts`. |
| I-034 | **Labels:** path objects are labelled between 10 px and 1.6 screen widths across. Side trips get a hotspot whenever they are visible, up to 1.6 screen widths across. At most 14 labels are shown at once. | D-037 and D-034 made concrete: small enough to read, and gone once an object fills the screen. | `src/scene/CosmicCanvas.tsx` and `POOL` in `src/ui/overlay.ts`. |
| I-035 | **Number display:** the scientific readout shows 2 significant figures and the human readout 3. Kilometres run up to 10⁷ km, astronomical units up to 0.1 light-year, then light-years. Below 10⁻³⁰ m the human readout uses scientific notation. | D-035, D-036 and D-066 made concrete: few enough digits that no placeholder or rounded value looks more precise than it is. Kilometres reach the Sun and the Moon's orbit; au cover the solar system. | `src/scale/units.ts`. |

## Remaining open items, decided by the AI under D-183

| ID | Choice | Why | To reverse |
| --- | --- | --- | --- |
| I-036 | **Build order (C-2):** the prototype stays as built. The remaining documents (D-162) are written next, the UI/UX document first. Build step 3 (the outward path) starts once the documents are approved **and** build step 2 is finished, as D-157 orders. Step 2 includes phone benchmarks; the phone is now named (D-185), but the benchmarks have not been run. | D-157 is the owner's own order. The prototype already exists and works, so removing it would gain nothing. | The owner allows build step 3 to run alongside the documents. |
| I-037 | **Wikipedia mirror list (D-181):** the validator rejects sources on these domains and their subdomains: wikiwand.com, wiki2.org, wikizero.com, wikimili.com, encyclopedia.thefreedictionary.com (mirrors and readers); dbpedia.org (data extracted from Wikipedia); wikipedia.de (chapter site); toolforge.org, wmflabs.org, wmcloud.org (Wikimedia tool hosts). | The list comes from the AI's own knowledge. It was **not verified online**: this session's network cannot reach these sites. A wrong entry only blocks sources on that domain, and no current source uses any of them. **Known gaps:** it is not complete. Most Wikimedia chapters use wikimedia.<country> domains (for example wikimedia.de), which are not on the list and not caught by the existing wikimedia.org rule; only the owner's own example, wikipedia.de, is. The three tool hosts are neither mirrors nor chapter sites: including them goes beyond D-181's wording, because their tools serve Wikidata and Wikipedia content. | Edit `MIRROR_DOMAINS` in `scripts/data/validate.ts` (added by the validator pull request for D-181). |
| I-038 | **Superseded by D-185** (devices named). **Benchmarks (C-5):** computer benchmarks (D-123, D-124) run on the owner's PC once the exact graphics card is confirmed. On Windows, Task Manager → Performance → GPU shows its name. Phone benchmarks wait until the owner names a phone. Until then, phone performance is checked only with browser device emulation (D-150), which does not measure real phone graphics speed, and the phone point budgets of D-124 stay unset. | D-171 asks for exact models, and the owner gave the graphics card only approximately. Emulation is the only free option without a phone. | The owner names the devices, or chooses others. |

## Known issues (not decisions)

- Journey-tape ticks for objects close in size sit within about 2 px of each other and are hard to tap. This is for the UI/UX Specification.
- three.js prints a deprecation warning for `THREE.Clock`, which comes from @react-three/fiber.
- The commit message of `T-002: Address independent review` cites D-120 for range-end framing. D-120 is "levels drawn"; the correct reference is D-006 and I-011 above.
- On narrow phone screens, object labels can be clipped at the left edge of the screen.
