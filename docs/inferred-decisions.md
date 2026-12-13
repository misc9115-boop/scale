# Inferred decisions (pending owner review)

On 2026-12-13 the owner delegated development overnight (D-176). Any choice the approved
decisions did not settle was made by the AI agent and recorded here. **None of these is
approved.** For each one the owner can approve it, change it, or replace it with a decision
in `decision-log.md`. Once that happens, the entry is marked with the outcome and the new
D-ID.

Each entry gives the choice, why it was made, and how to reverse it.

## Conflicts that need the owner

| ID | Topic | Situation |
| --- | --- | --- |
| C-1 | Public repository | D-012 and D-112 call for private development. The owner chose the existing repository `misc9115-boop/scale`, which is **public** (D-175). Everything pushed there, decision log included, is readable by anyone. The owner's name was removed from the exported decision log for this reason. Options: make the repository private, or keep it public and amend D-012/D-112. Private repositories on the free plan have limited GitHub Actions minutes, so the $0 budget (D-177) affects this choice. |
| C-2 | Build order | D-157 puts "documents approved" before the technical prototype. Development was authorized before the 22 documents (D-162) were written. The prototype (build step 2) was built from the decision log alone. The documents are still to be written. |

## Process

| ID | Choice | Why | To reverse |
| --- | --- | --- | --- |
| I-001 | Pull requests are stacked: T-001 → T-002 → T-003, each based on the previous branch. | Each task needs the one before it, and D-153 asks for one branch per task. | None needed. Merge in order. |
| I-002 | Internal pull requests (scaffold, engine, docs) merge after green CI and an independent AI review. User-visible pull requests (the prototype view) and content stay open for the owner. | This follows D-154. | — |
| I-003 | Agent commits carry no DCO `Signed-off-by` line. | No decision asks for one, and the owner is the only person contributing. | Add `-s` to commits and a DCO check in CI. |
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
| I-009 | The camera has a fixed 30° horizontal field of view and a fixed 28° tilt. | With a fixed vertical angle, framed objects came out 2–3% too large on wide screens, which breaks D-121. A fixed horizontal angle makes sizes correct on every aspect ratio. | Change `HORIZONTAL_FOV_DEG` and `CAMERA_TILT_DEG` in `src/scale/camera.ts`. Tests guard accuracy. |
| I-010 | **D-121 region:** the 1% guarantee applies within a circle around the screen centre whose radius is ¼ of the screen width. That is about 7.6° off the camera axis. | Perspective stretches objects near the edges of the screen. No perspective camera can keep every off-axis object within 1%. Inside this circle, tests confirm sizes within 1%. | Narrow the field of view (which keeps more of the screen within 1%, but flattens depth), or change the definition. |
| I-011 | **Framing:** a key object fills 30% of the screen width when it is "in view". The zoom range ends when the Planck length, or the 8.8 × 10²⁶ m observable universe, fills 30%. | This makes both ends of the range consistent with every other stop. | Change `FRAMING_FRACTION` in `src/scale/constants.ts`. |
| I-012 | Autoplay easing slows the zoom to half speed within about ±0.35 decades of a key object. Fly-to lasts between 1.2 and 6 s (distance ÷ 4 decades per second). Objects fade in from 2 to 6 px, and fade out between 40× and 200× the screen width. | These are the D-125, D-126 and D-127 wording made concrete. Driven-controller tests confirm the D-129 tour lengths still hold: about 3 min outward, about 3 min 50 s inward, and about 1 min 50 s in the gap. | Constants in `src/scale/zoom.ts` and `src/scale/view.ts`. |
| I-013 | In reduced-motion mode, the journey tape and "Back to path" jump straight to the target behind a 300 ms fade, while the tape marker glides for 600 ms (D-127). **The autoplay tour still zooms continuously in reduced-motion mode.** | D-127 covers travel to distant objects, not the tour. A continuous zoom has no sudden movement. | Disable or slow autoplay when reduced motion is on. |
| I-014 | Objects more than 10,000 view widths from the focus are not drawn. | They are far off screen, and their positions would lose precision in the GPU's 32-bit floats (D-118, D-119). | `CULL_VIEW_UNITS` in `src/scene/CosmicCanvas.tsx`. |

## Object dataset (D-113, until the Object Dataset Specification is written)

| ID | Choice | Why | To reverse |
| --- | --- | --- | --- |
| I-020 | Each object is a YAML file, `data/objects/<id>.yaml`, checked against `data/schema/object.schema.json`. | D-113 allows YAML or JSON. YAML is easier for people to read and review. | Convert to JSON. The schema stays the same. |
| I-021 | The Planck length uses a third kind, `scale-marker`, alongside D-046's "individual" and "representative type". It must have the knowledge status "Theoretical scale". | The Planck length is not an object, so neither D-046 kind fits it. D-054 already names markers. | Remove the kind and handle markers some other way. |
| I-022 | An uncertainty can be marked `not-quantified` (with a note) until it has been researched. The validator warns about it but does not fail. | Several draft values have no published uncertainty yet. Making one up would break the rules. | Make it an error before release. |
| I-023 | Each value records how it was checked: `verified-official-page`, `pointer-only` or `unverified-memory`. Anything below verified produces a warning. | D-068 asks for a last-checked date and checker. The grade shows what is still to do. | — |
| I-024 | `placement` (path, role, the stop a side trip branches from) is kept separate from `part_of`. | A side trip is not always part of the stop it branches from. For example, a red blood cell is not part of a skin cell. | — |
| I-025 | Precision rule (D-066): a value may show at most one digit finer than the leading digit of its ± uncertainty. In other words, up to two uncertainty digits, as CODATA does. | This is the usual metrology convention. | Change `uncertaintyStep` in `scripts/data/validate.ts`. |

## Path list (D-165, approved in advance by D-176)

| ID | Choice | Why | To reverse |
| --- | --- | --- | --- |
| I-015 | The draft path list v0.1 has 46 objects: 23 outward, 12 inward and 11 side trips. Its sources and verification grades are in the dataset pull request. | D-165 and D-176. | Edit the list. Every entry is one YAML record. |
| I-016 | The water molecule (≈0.28 nm) is a side trip, not a main-path stop. | It is smaller than the carbon atom's van der Waals diameter (≈0.34 nm), so it would break the size order of the path. | Move it back to the path, after the carbon atom. |
| I-017 | The quark is shown as an upper limit on its **radius**: smaller than 4.3 × 10⁻¹⁹ m (ZEUS 2016). It is drawn as a limit, not a sphere. | The published limit is on the radius. Doubling it into a "diameter" would state something the source does not. | — |
| I-018 | The outer end of the path is the observable universe, 8.8 × 10²⁶ m (particle horizon). The CMB last-scattering surface (≈8.6 × 10²⁶ m) is a separate stop just inside it. | The range end was already approved as 8.8 × 10²⁶ m. | Remove the CMB stop. |
| I-019 | The starting point is the South Mall lawn, about 120 m south of the Main Building at about 30.2850 N, 97.7394 W (±50 m). | D-164: "UT Austin, near the Tower". The spot is an estimate and **has not been checked against imagery**. The USGS map services cannot be reached from the build environment. | Pick a different spot. |

## Known issues (not decisions)

- Journey-tape ticks for objects close in size sit within about 2 px of each other and are hard to tap. This is for the UI/UX Specification.
- three.js prints a deprecation warning for `THREE.Clock`, which comes from @react-three/fiber.
- The commit message of `T-002: Address independent review` cites D-120 for range-end framing. D-120 is "levels drawn"; the correct reference is I-011 above.
