> Exported from the owner's Claude Doc "Cosmic Scale — Decision Log". The Claude Doc is the working copy; this file is the repository copy (D-156).

# Cosmic Scale — Decision Log

Dec 13, 2026

## Status

Round 1 (Product vision and core experience), Round 2 (Scientific scope), Round 3 (Core visualization), Round 4 (Object database), Round 5 (Scientific accuracy), Round 6 (Education), Round 7 (Exploration), Round 8–9 (Visual design and assets), Round 10 (Accounts and community), Round 11 (Architecture), Round 12 (Math and rendering), Round 13 (Content management), Round 14 (Financial and operational) and Round 15–16 (Testing, development and release) are complete. Rounds 8–9 and 15–16 were merged. The interview is finished. The owner approved the final review package (D-161). Round 17 settled the open questions (D-164 to D-174). The owner authorized development on 2026-12-13 (D-175 to D-177), and work is under way in misc9115-boop/scale. Conflicts C-1, C-3 and C-4 were resolved the same day (D-178 to D-180), and Wikipedia mirrors were banned (D-181). The owner then settled the remaining open items, named the benchmark devices and postponed the benchmarks (D-182 to D-187). The owner answered the 24 UI/UX questions (D-188), then confirmed the remaining details and approved the UI/UX Specification (D-189).

- Only decisions the project owner has explicitly approved are recorded as approved.
- Undecided items stay listed as open. They are never filled in with defaults.
- Each decision has an ID (D-xxx) so later documents can trace back to it.

## Approved decisions — Round 1

Cosmic Scale is a curiosity-led, cinematic but scientifically rigorous journey. It starts at a human and zooms continuously in and out through one believable world.

| ID | Topic | Decision |
| --- | --- | --- |
| D-001 | Primary purpose | Exploration first. Deep scientific explanations are always one step away. |
| D-002 | Primary audience | The curious general public: teens and adults with no assumed science background. |
| D-003 | Scientific depth | Three explanation levels for each topic: beginner, intermediate, advanced. |
| D-004 | Core experience | A continuous zoom across orders of magnitude as the backbone, plus a comparison capability (see D-015). |
| D-005 | Quantities | Physical size first. The design must allow mass, time, energy and other quantities to be added later. |
| D-006 | Range | The full range, from the Planck length to the observable universe. Theoretical, unmeasured or uncertain regions get a distinct visual treatment. |
| D-007 | Tone | A cinematic, film-like camera and believable environments. Labels and data stay precise and calm. Replaces the earlier "scientific with awe" answer. |
| D-008 | Visual provenance | Every image or model visibly states its type: real observation, scientific reconstruction, or artistic interpretation. |
| D-009 | Guidance | Free exploration by default, with optional curated guided tours. |
| D-010 | Devices | Desktop browsers and phones/tablets (touch) are both required. Classroom displays and VR/AR are not in scope. |
| D-011 | Availability | Private for now, at zero cost. Intended to be hosted publicly later. |
| D-012 | Licensing intent | Fully open source (code and scientific dataset), released under open licenses at public launch. Developed privately until then. **Amended by D-178:** development stays public. |
| D-013 | Differentiators | Every value sourced with its uncertainty and ranges; layered explanations; expansion beyond size; a rich, continuous 3D experience; objects shown in context, not floating on blank backgrounds. |
| D-014 | Journey structure | Starts at a human. One main outward path and user-selectable inward paths (refined by D-019), with side trips to nearby or related objects at each scale and a return to the path. |
| D-015 | Comparisons | A separate comparison mode for side-by-side views. The main world stays contextual. |
| D-016 | Success measures | Scientific credibility, public reach, and personal/portfolio value. |
| D-017 | Build model | The owner directs and approves. AI coding agents write all code; the owner does not code. |
| D-018 | Decision record | This Claude Doc is the record of approved decisions. |

## Approved decisions — Round 2

Version 1.0 covers one outward journey and one inward journey (fingertip skin), with 40–80 objects and a few side trips. The long-term scope spans every category from fundamental particles to the cosmic web.

| ID | Topic | Decision |
| --- | --- | --- |
| D-019 | Inward paths | Several inward paths that the user chooses between. Version 1.0 has one: fingertip skin. Others (such as blood or eye) come later. |
| D-020 | Unknown gap | The \~16 orders of magnitude between the quark size limit and the Planck length are traversed at the same pacing as the rest of the zoom, clearly marked as unknown. |
| D-021 | Outward starting point | One fixed real place on Earth. The specific place is not yet chosen. |
| D-022 | Outer edge | The journey ends at a labelled horizon showing the measured cosmic microwave background map, explained as the limit of what can be seen, not an edge of the universe. |
| D-023 | Long-term categories | Micro: fundamental particles, nuclei and nucleons, atoms, molecules. Life: biomolecules and viruses, cells and microbes, human body, plants and animals. Human world: human-made objects, buildings and landmarks, geography. Astronomy: solar system, stars and remnants (including black holes and exoplanets), nebulae and clusters, galaxies and cosmic web. Earth systems (atmosphere layers, interior, magnetosphere) were not selected. |
| D-024 | Hypothetical objects | Included with an explicit status label (Inferred, Hypothesis, Disputed) and a distinct visual treatment. |
| D-025 | Version 1.0 breadth | Full inward and outward main paths, plus a small curated set of side trips. |
| D-026 | Version 1.0 size | About 40–80 objects. |
| D-027 | Next quantity | Mass, after Version 1.0. |
| D-028 | Definition-dependent sizes | One headline value with its definition named; every alternative definition and source in the details panel. |
| D-029 | Star and galaxy positions | Real catalogue positions where measured; statistically realistic generated fill elsewhere, visibly labelled as generated. |
| D-030 | Observed versus present-day view | Default is the universe as observed (light-travel view). A toggle shows model-based present-day positions, with an explanation. |

## Approved decisions — Round 3

Users zoom freely or press play for a cinematic autopilot, at a speed they control. The camera keeps a fixed, path-set angle over a fully 3D world, and side trips start from visible hotspot markers.

| ID | Topic | Decision |
| --- | --- | --- |
| D-031 | Zoom control | Free zoom (scroll, pinch, keys) plus an optional autoplay that flies the path cinematically and can be paused or taken over at any time. |
| D-032 | Speed | Users can change zoom speed anywhere. The unknown gap is never skipped (keeps D-020). |
| D-033 | Camera | Fixed viewing angle set by the path; no user rotation. Scenes are fully 3D (depth, parallax, lighting), keeping the 3D differentiator in D-013. |
| D-034 | Side trips | Started from visible hotspot markers at each scale, with a way to return to the path. |
| D-035 | Scale indicators | A scale bar, the current field-of-view width in scientific notation, and a journey tape from Planck length to observable universe with a position marker. No familiar-comparison text line. |
| D-036 | Units | SI with adaptive prefixes (nm, µm, km), plus au, light-years and parsecs at astronomical scales. The metre equivalent is always available. No imperial units. |
| D-037 | Labels | The key object or objects at each scale are labelled automatically; others on hover or tap. |
| D-038 | Info panel | Side panel on desktop, bottom sheet on phones; the scene stays visible. |
| D-039 | Representation changes | Smooth crossfade, with a brief visible notice whenever the provenance type changes. |
| D-040 | Atoms | Electron probability clouds by default. Bohr and other models are viewable only when clearly labelled as simplified or historical. |
| D-041 | Unknown-gap visuals | Dark space with scale markers and occasional explanatory text. Nothing speculative is drawn. |
| D-042 | Uncertainty in the scene | Numbers always in the info panel. Visual range outlines (minimum and maximum) appear in comparison mode or when the user turns them on. |
| D-043 | Atmosphere | Rendered accurately as scenery, with no labels or info panel (keeps Earth systems out of scope, D-023). |
| D-044 | Large comparison ratios | Always true scale. Objects too small to see get a locator marker, and one tap animates the zoom between them. |
| D-045 | First visit | A short, skippable cinematic opening that settles on the human, then light hints on how to zoom. |

## Approved decisions — Round 4

Every object is an auditable record: each size carries its uncertainty, definition, method, source and change history, and every visual carries its provenance and license.

| ID | Topic | Decision |
| --- | --- | --- |
| D-046 | Object kinds | Records are either a specific individual (Jupiter) or a representative type (a typical red blood cell), flagged as such and shown to users. |
| D-047 | Classification | Cosmic Scale's own category tree, matching D-023, plus links to authoritative external identifiers where they exist (e.g. Wikidata, Protein Data Bank, NCBI Taxonomy, SIMBAD). |
| D-048 | Language | English for Version 1.0. Names and texts are stored so translations can be added later. |
| D-049 | Relationships | 'Part of / contains' (nesting used by paths and side trips) and 'related concepts' (educational links). Similar-size neighbours are calculated, not stored. |
| D-050 | Measurement record | Each value stores: value, unit, uncertainty type (±, asymmetric, range or upper limit) and amounts, definition used, measurement method, source citation, source date, and date retrieved. |
| D-051 | Conflicting sources | Every credible published value is stored with its source. The headline value is chosen by a written, consistent rule. Values are never averaged across methods. |
| D-052 | Dimensions | One named headline 'characteristic size' for display, plus full dimensions or shape axes where known. |
| D-053 | Mass data | The database can hold mass, but mass values are not researched for Version 1.0. |
| D-054 | Knowledge status | Observed, Measured indirectly, Inferred, Hypothesis, Disputed, plus Theoretical scale for markers like the Planck length. |
| D-055 | Explanation structure | The same headed sections at all three levels: What it is, How big, How we know, Why it matters. |
| D-056 | History | A short, cited discovery and measurement history for each object. |
| D-057 | Media record | Each visual stores provenance type, creator, source URL, license, required credit line, date, and, for reconstructions, the scientific data it was built from. |
| D-058 | Boundaries | Each size states its boundary type (Sharp, Convention-defined, Model-defined, Unknown) with a short explanation. |
| D-059 | Variation | Sizes that vary store a typical value, the variation range, and the conditions or date they apply to. |
| D-060 | Data history | Every change to scientific data is recorded: old value, new value, date, reason and approver. |
| D-061 | Open dataset | At public launch the scientific dataset is also published as a standalone, documented, downloadable dataset. |

## Approved decisions — Round 5

Science is checked by AI research, automated checks and the owner's approval, with no outside expert review. Sources follow a strict tier order, and AI assistance is disclosed to users.

| ID | Topic | Decision |
| --- | --- | --- |
| D-062 | Interview process | Rounds 8 and 9 (visual design; images and models) are merged, as are Rounds 15 and 16 (testing; development and release). Rounds run with fewer questions. |
| D-063 | Acceptable sources | Tier 1: standards bodies, official agency data and peer-reviewed papers. Tier 2: authoritative reviews, textbooks and university resources, with justification. Wikipedia and Wikidata are used only to find primary sources, never cited. **Extended by D-181** to Wikipedia mirror and chapter sites. |
| D-064 | Headline rule | Standards-body value if one exists (CODATA, IAU, PDG), then the most recent authoritative review or consensus, then the most recent major measurement. The reason is written down. |
| D-065 | Typical values | Representative types use a published typical value or the centre of a published range, always shown with the range. A documented reference specimen is used where one exists. |
| D-066 | Precision | Never more digits than the uncertainty supports. Rounded at beginner level; full precision with uncertainty at advanced level and in sources. |
| D-067 | Scientific review | AI research, automated checks and owner approval. No outside expert review is planned. |
| D-068 | Review status | A last-checked date and checker are recorded for each value, internally only. Not shown in the app. |
| D-069 | Re-checks | Values are re-checked when a major standard publishes a new edition, in a yearly sweep, and promptly when an error is reported. |
| D-070 | Debated science | State the consensus where one exists, then present the main competing positions neutrally with citations. |
| D-071 | Wording standard | A mandatory written guide with approved phrasing for each knowledge status (e.g. "no measured size; smaller than X"). |
| D-072 | Automated checks | Units and format; nesting sanity (parts smaller than what contains them); cross-checks against linked external records, flagged for human review; broken citation links and DOIs. |
| D-073 | AI disclosure | A clear statement of AI assistance and the checking process on an About page, plus a brief note on each object. |

## Approved decisions — Round 6

Education stays inside exploration. Version 1.0 has two guided tours, a glossary, misconception callouts, advanced-level math and curated links. Quizzes, demos and classroom materials are out of 1.0.

| ID | Topic | Decision |
| --- | --- | --- |
| D-074 | Choosing a level | A default level chosen once and remembered on the device, plus a level switch in every info panel. |
| D-075 | Guided tours | Two tours in Version 1.0: one inward, one outward, following the main paths. |
| D-076 | Mathematics | Formulas and short worked calculations at the advanced level only. |
| D-077 | Misconceptions | A labelled "Common misconception" note where a well-documented misconception exists. |
| D-078 | Glossary | Marked terms show a short definition on tap, plus a full glossary page. |
| D-079 | Extra features in 1.0 | Curated "learn more" links to reputable sources only. Interactive demos, quizzes and classroom materials are not in Version 1.0. |
| D-080 | Tour narration | Spoken voice plus captions, provided a no-cost voice option with acceptable licensing is available. Until then, captions only. No paid voiceover. |

## Approved decisions — Round 7

Discovery in Version 1.0 happens mainly in the world itself: zooming, hotspots and panel suggestions. Search exists only inside comparison mode, and every view has a shareable link.

| ID | Topic | Decision |
| --- | --- | --- |
| D-081 | Search | No general search in Version 1.0. A search box exists only inside comparison mode, for adding objects. |
| D-082 | Comparison size | Up to 5 objects at once. |
| D-083 | Building comparisons | An "Add to comparison" button in every info panel, search within comparison mode, and a few curated starter comparisons. |
| D-084 | Shareable links | Each view (scale, object or comparison) has a link that reopens exactly that view. |
| D-085 | Favourites and history | Not in Version 1.0. |
| D-086 | Panel suggestions | The object's curated related concepts, plus automatically calculated "similar in size" objects from other categories. |

## Approved decisions — Round 8–9

The interface is a minimal, dark "scientific instrument" overlay. Visuals come from real open imagery, data-driven rendering and code-built models, all under open licenses, with free pre-recorded narration and ambient music.

| ID | Topic | Decision |
| --- | --- | --- |
| D-087 | Interface style | Minimal "scientific instrument" overlay: thin lines, small precise type, translucent panels. |
| D-088 | Interface colours | Deep Space Neutral: near-black #0B0E14, cool grey #2A3140, off-white text #E8ECF2, cyan accent #4FD1E8. |
| D-089 | Modes | Dark interface only. |
| D-090 | Typography | One openly licensed sans-serif family with equal-width (tabular) digits. |
| D-091 | Reduced motion | When the device's reduce-motion setting is on, or a manual toggle is used, cinematic flights become short fades and gentle steps. Every feature stays usable. |
| D-092 | Accessibility | WCAG 2.2 Level AA for all interface and text. |
| D-093 | Music and sound | Ambient music and soft interface sounds, on by default (starting at the first tap, as browsers require), with a visible pause/mute control. |
| D-094 | Low-powered devices | Automatic quality levels based on device performance, with a manual override. |
| D-095 | Asset sources | Hybrid: real openly licensed imagery and data where it exists; data-driven rendering for space and large structures; original models for reconstructions. Each is provenance-labelled. |
| D-096 | Asset creation | AI coding agents build models and textures in code from scientific data and references, approved by the owner. No AI image generators. |
| D-097 | License for original assets and texts | CC BY 4.0. |
| D-098 | Real images | Kept scientifically unaltered except cropping and scaling; any processing recorded. |
| D-099 | Narration voice | Kokoro-82M (free, Apache-2.0), pre-recorded into audio files, with captions. Meets the condition in D-080. |
| D-100 | CMB map | NASA WMAP map, credited "NASA/WMAP Science Team". |
| D-101 | Music sources | CC0 and CC BY tracks only, credited in a credits file. No Pixabay audio. |
| D-102 | Starting country | USA, using public-domain aerial imagery (NAIP, \~60 cm) and lidar terrain (USGS 3DEP). The exact site is not yet chosen. |

## Approved decisions — Round 10

Cosmic Scale has no user accounts. After launch, the public can report errors and contribute through the open repository, with the owner approving everything.

| ID | Topic | Decision |
| --- | --- | --- |
| D-103 | Accounts | None. Use is fully anonymous; preferences stay on the device. |
| D-104 | Error reports | A "Report an error" link on each object opens a pre-filled issue on the public code repository. |
| D-105 | Outside contributions | Accepted after public launch (corrections and new objects). Each must pass the automated checks and owner approval. |
| D-106 | Analytics | Privacy-friendly, cookie-free, aggregate-only analytics; no personal tracking. |

## Approved decisions — Round 11

Cosmic Scale is a fully static TypeScript web app built on three.js (WebGL 2), React and react-three-fiber. Scientific data lives as one validated file per object in a GitHub repository, and large files are stored outside git.

| ID | Topic | Decision |
| --- | --- | --- |
| D-107 | Server | Fully static website; no backend. |
| D-108 | 3D library | three.js (MIT). |
| D-109 | Graphics API | WebGL 2 now; move to WebGPU when three.js marks its WebGPU renderer stable. |
| D-110 | Interface framework | TypeScript with React and react-three-fiber. Animation state is kept outside React for performance. |
| D-111 | Launch hosting | The build works on any static host; the launch host is chosen in Round 14. |
| D-112 | Repository | GitHub: private during development, public at launch. Created only after development is authorized. **Amended by D-178:** the repository is public during development. |
| D-113 | Data storage | One human-readable file per object, validated against a schema on every change. The build generates the app's data and the downloadable dataset (Frictionless Data Package v2). Git provides the change history. |
| D-114 | Large files | Imagery, terrain, star data, audio and music are stored outside git; a manifest with license records stays in the repository. |
| D-115 | Offline | Installable on phones; works offline for the app, data, captions and narration; imagery cached as viewed. |
| D-116 | Molecules | Built inside the main three.js scene from Protein Data Bank data; Mol\* and NGL used only as references. |
| D-117 | Earth | three.js with the MIT-licensed takram atmosphere add-on, plus self-hosted, pre-processed open imagery and terrain. |

## Approved decisions — Round 12

The 62-orders-of-magnitude zoom uses nested scale frames with camera-relative rendering, keeps every object within 1% of true scale, and moves at one constant pace per power of ten. Invisible technical details now go into the technical specification for approval as a whole.

| ID | Topic | Decision |
| --- | --- | --- |
| D-118 | Coordinates | Nested scale frames: each object is positioned relative to its parent as a local value plus a power of ten (after Fu & Hanson 2007 and OpenSpace 2017). Rendering is camera-relative. |
| D-119 | Depth | Reversed-Z depth where the device supports it; logarithmic depth otherwise. |
| D-120 | Levels drawn | The current scale level plus its nearest neighbours (about 2–4 levels). |
| D-121 | Scale accuracy | Each object's on-screen size matches its headline value within 1%, checked by automated tests at many zoom levels. **Reworded by D-179:** the 1% applies at the focus depth inside the central circle. |
| D-122 | Cosmological model | Planck 2018 ΛCDM parameters (e.g. H0 = 67.4 ± 0.5 km/s/Mpc), named in the app. The Hubble-tension (other methods give \~73) is explained at advanced level. |
| D-123 | Performance | Any device with WebGL 2 is supported. Targets: 60 frames per second on desktop, 30+ on mid-range phones from about 2021, with automatic quality reduction. |
| D-124 | Star and galaxy point budgets | Set per quality tier from benchmarks on real devices. |
| D-125 | Zoom speed | Constant orders of magnitude per second, multiplied by the user's speed control. Autoplay eases gently around key objects; the unknown gap is never sped up. |
| D-126 | Appearing and disappearing | Objects fade in when a few pixels across and fade out when much larger than the screen. Sizes are always true. |
| D-127 | Travel to distant objects | A fast flight through the intervening scales; a quick fade with the journey tape animating in reduced-motion mode. |
| D-128 | Technical details | Details invisible to users are proposed in the technical specification, which the owner approves as a whole. Anything users would notice is still asked as a question. |
| D-129 | Autoplay length | One shared speed: outward about 3 minutes, inward about 3 minutes 50 seconds (unknown gap about 1 minute 50 seconds), before easing. |

## Approved decisions — Round 13

Content flows from AI draft to automated checks to a readable review page that the owner approves, one object at a time, via a free private online preview. Nothing unsourced or unlicensed can be published.

| ID | Topic | Decision |
| --- | --- | --- |
| D-130 | Content workflow | An AI agent drafts the object (data, texts, media record); automated checks run; the owner reviews a generated review page showing the object as users will see it, with its sources and check results; the owner approves or requests changes. |
| D-131 | Admin app | None. Review pages are generated automatically; edits happen through agents and the repository's pull-request screens. |
| D-132 | Approval unit | One approval per object, or per change to an object. |
| D-133 | Change record | Each change is recorded in a standard structured format in the repository (reason, source, approver). The build generates a readable changelog included in the downloadable dataset. |
| D-134 | Citation display | Short form in the info panel (e.g. "Tully et al., 2014", linked), plus a full reference in the Sources section: authors, year, title, journal or publisher, DOI or URL, date accessed. |
| D-135 | Publishing block | The build refuses to publish if any value lacks a citation or any asset lacks its license or credit. |
| D-136 | Data imports | Import scripts pull values, uncertainties and citations from structured sources with APIs into draft files; agents research the rest. All still go through checks and approval. |
| D-137 | Going live | After public launch, each approved change that passes checks is published automatically. |
| D-138 | Private preview | A private online preview on Cloudflare's free static hosting behind its free login gate (Cloudflare Access). Each proposed change gets its own review link, viewable on any device. |
| D-139 | Crash reporting | No automatic error monitoring in Version 1.0. |
| D-140 | Report triage | Scientific errors first, then broken features, then everything else; best effort, with no promised response time. |

## Approved decisions — Round 14

Development costs $0, with every cost approved item by item. The site launches on Cloudflare, free and ad-free, under MIT (code) and CC BY 4.0 (assets, texts, dataset).

| ID | Topic | Decision |
| --- | --- | --- |
| D-141 | Development budget | $0. Any cost, however small, needs the owner's explicit approval item by item. |
| D-142 | Launch budget | Decided at launch (e.g. whether to buy a \~$10–15/year domain). |
| D-143 | Launch host | Cloudflare. |
| D-144 | Monetization | None in Version 1.0; optional donations may be considered later if costs appear. No ads. |
| D-145 | Code license | MIT. |
| D-146 | Dataset license | CC BY 4.0. Third-party items keep their own licenses, listed per item. |
| D-147 | Contribution terms | Contributions are accepted under the project's licenses, with a Developer Certificate of Origin sign-off. No contributor agreement. **Amended by D-180:** the sign-off applies to human contributors. |
| D-148 | Name | "Cosmic Scale" stays the working name; a name and trademark search happens before public launch. |

## Approved decisions — Round 15–16

Version 1.0 is built engine-first in small approved tasks. Every change passes automated tests and an independent AI review, and the owner approves anything visible. Version 1.0 is a private, fully accepted build; public launch is a separate decision.

| ID | Topic | Decision |
| --- | --- | --- |
| D-149 | Automated tests | Four kinds of tests: unit tests; end-to-end browser tests; visual regression tests, which compare screenshots against approved baselines; and accessibility checks, meaning automated WCAG scans plus a manual keyboard and screen-reader pass before release. |
| D-150 | Test matrix | Automated browser testing covers the latest two versions of Chrome, Edge, Firefox, Safari (macOS and iOS) and Samsung Internet. The owner also checks their own devices manually through the preview. No paid device lab. |
| D-151 | Security | Dependency vulnerability scanning, a strict content security policy, no secrets in the repository, and pinned dependency versions. No load testing. |
| D-152 | Code review | Every change must pass all automated tests and a review by an independent AI agent, one that did not write the change. That agent checks the change against the specifications. The owner reviews visible results, not code. |
| D-153 | Repository workflow | The main branch always works. Each task gets its own branch and pull request, and nothing merges until the checks and the AI review pass. |
| D-154 | Owner approvals | The owner approves every content object and every user-visible change, using a preview link and a plain-language summary. Internal-only changes merge once the checks and AI review pass, and are listed in a weekly summary. |
| D-155 | AI agent rules | The repository holds a strict rules file for AI agents. Agents must: follow the approved documents; never invent requirements; stop and ask when something is undecided; cite the decision IDs each change implements; and stay within the task's scope. Spending, accounts and external services all need the owner's approval. |
| D-156 | Documentation home | The documents, including this decision log, live as Markdown files in the code repository. The owner also gets a readable Claude Doc copy. |
| D-157 | Build order | 1. Documents approved. 2. Technical prototype: full-range zoom with placeholder objects, the 1% scale tests and phone benchmarks. 3. Outward path. 4. Inward path. 5. Panels, education and comparison. 6. Audio, accessibility and polish. 7. Private Version 1.0. 8. Public launch. |
| D-158 | Meaning of Version 1.0 | Version 1.0 means every approved 1.0 feature and object is complete and accepted, and the site is still private. Public launch is a separate later decision. It comes after the name check, the launch budget and the owner's go-ahead. |
| D-159 | Version 1.0 acceptance | Version 1.0 is accepted when: all automated tests pass, including the 1% scale and science checks; performance targets are met on the benchmark devices; the WCAG 2.2 AA audit passes; the owner has approved every object; and the license manifest is complete. The owner then gives final sign-off. |
| D-160 | Task structure | Work is split into small tasks generated from the approved documents. Each task has an ID, objective, requirements, references, dependencies, deliverables, acceptance criteria, tests, exclusions and approval needs. The owner approves each task before work starts. |

## Approved decisions — Final review

| ID | Topic | Decision |
| --- | --- | --- |
| D-161 | Final review package | The owner approved the final review package as written: scope, unresolved decisions, risks, conflicts, architecture, documentation structure, roadmap and Version 1.0 requirements. This does not authorize development. |
| D-162 | Documentation structure | The 22 documents as proposed. Object Dataset Specification replaces "Database Schema" and Data and URL Interfaces replaces "API Specification", because the site has no server. |
| D-163 | Open decisions | All open questions are settled now, in a final Round 17, before any document is drafted. |

## Approved decisions — Round 17 (open items)

| ID | Topic | Decision |
| --- | --- | --- |
| D-164 | Starting site | The University of Texas at Austin campus, near the UT Tower, in Austin, Texas. The exact standing point, and its NAIP and 3DEP coverage, are checked as part of the path-stop draft. |
| D-165 | Path stops and side trips | An AI agent drafts the full list of path stops and Version 1.0 side trips, with sources. The owner edits and approves it. |
| D-166 | Unknown-gap notes | 3–4 explanatory notes at key thresholds, worded according to the wording guide (D-071). |
| D-167 | Expert review | D-067 is confirmed: no outside expert review, before or after public launch. The credibility risk stays in the risk register. |
| D-168 | Browsing | Every object appears as a small tick on the journey tape; tapping a tick flies there. There is no separate browse panel. |
| D-169 | Label layout | Labels sit beside their objects with thin leader lines, and move to avoid overlapping each other. |
| D-170 | Font | Inter (SIL Open Font License), using its tabular digits. |
| D-171 | Benchmark devices | The owner's own computer and phone. The owner names the exact models before the prototype starts. **Answered by D-185.** |
| D-172 | Network access | The owner allows named official websites in this environment's settings, approving each host. This covers automated checks, imports and the re-check of provisional research, including Kokoro's training-data terms. |
| D-173 | Trademark search | An AI agent searches the web and app stores, and the owner runs the free official USPTO search. This is not legal advice. |
| D-174 | Launch budget | D-142 is confirmed: the launch budget, including any domain, is decided at launch. $0 until then. |

## Implications and notes — Round 17

- **Starting at UT Austin (D-164).** The aerial imagery is public domain, but the university's names and logos are its trademarks. The site must not suggest that the university endorses it, and must not use university branding. A campus with dense buildings also needs building geometry beyond bare terrain; the technical spec will say how that is built.
- **No expert review, confirmed (D-167).** The owner has accepted this risk. The remaining safeguards are tiered sources, the wording guide, the automated cross-checks, AI disclosure and owner approval.
- **Benchmark models still needed (D-171).** The phone must be a mid-range model from about 2021 for the 30 fps target to mean what D-123 intends. If the owner's phone is much newer, the target is only partly tested. **Named in D-185; partial coverage accepted in D-186.**
- **Settled without a question.** The change-record format goes into the technical spec (D-128, D-133). The free Cloudflare account is an owner action at the start of build step 2 (D-138).
- **Next step.** Drafting the path list (D-165) needs official sources, so the owner will be asked to allow those hosts (D-172) first.

## Approved decisions — Development authorization (2026-12-13)

| ID | Topic | Decision |
| --- | --- | --- |
| D-175 | Development authorized | The owner explicitly authorized development on 2026-12-13, in the existing GitHub repository misc9115-boop/scale. That repository is **public**, which conflicts with D-012 and D-112 (private development). The owner chose this repository; the conflict is flagged for the owner to resolve. **Resolved by D-178.** |
| D-176 | Overnight delegation | The owner approved the path-stop draft in advance (D-165). Overnight, the AI may make undecided choices itself, recording each one as "Inferred, pending owner review" for a morning report. |
| D-177 | Budget | Absolutely $0 is spent on the project for now. No paid services, accounts, purchases or trials. This tightens D-141. |

## Approved decisions — Conflict resolutions (2026-12-13)

| ID | Topic | Decision |
| --- | --- | --- |
| D-178 | Repository visibility | The repository misc9115-boop/scale stays **public** during development. This amends D-012 and D-112 and resolves conflict C-1. |
| D-179 | Scale accuracy region | D-121 is reworded: each object's on-screen size matches its headline value within 1% **at the focus depth, inside the central circle** (option (a) of C-3, which refers to the circle in I-010; that circle's radius, ¼ of the screen's longer side, was not discussed separately). Toward the screen edges, and off the focus plane, sizes differ by perspective as measured in C-3. Tests measure those differences too. The 3D perspective view (D-033) is kept. This resolves conflict C-3. |
| D-180 | DCO sign-off | D-147 is amended: the Developer Certificate of Origin sign-off applies to **human contributors**. Commits written by an AI agent carry a `Co-Authored-By` line instead and merge only with the owner's approval. This resolves conflict C-4. **Clarified by D-182:** for internal-only changes, D-154's standing approval counts. |
| D-181 | Wikipedia mirrors | D-063 is extended: sites that mirror Wikipedia or Wikidata content, and Wikipedia chapter sites, are never cited either. A named list of these domains is to be added to the data validator. The list is still to be approved by the owner (the question gave wikiwand.com and wikipedia.de only as examples). **The list was delegated to the AI by D-183:** see I-037, pending owner review. |
| D-182 | Merge approval for AI-written internal changes | The owner chose option (b) of C-6: D-154's standing approval counts as the owner's merge approval for internal-only changes, AI-written ones included. They merge once the checks and the independent AI review pass. User-visible changes and content still need the owner's explicit approval (D-154). This clarifies D-180 and resolves C-6. |
| D-183 | Delegation of the remaining open items | The owner asked the AI to decide the remaining open items of 2026-12-13: build order (C-2), the D-181 domain list, how benchmarks proceed (C-5) and the follow-up on code comments. As under D-176, each choice is recorded in `inferred-decisions.md` as pending owner review. |
| D-184 | Benchmark computer (D-171, partial) | The owner's computer is an older PC. The owner does not know its exact parts; the graphics card is "like a 1070 or something like that" (presumably an NVIDIA GeForce GTX 1070, unconfirmed). The phone model has not been named. **Superseded by D-185.** |
| D-185 | Benchmark devices (D-171) | Computer: Intel Core i5-6600K at 3.5 GHz with an NVIDIA GeForce GTX 1070. Phone: iPhone 14 Pro Max. These are the owner's own devices for the benchmarks of D-123 and D-124. This answers D-171 and resolves C-5. |
| D-186 | Phone target coverage | The owner accepts that the iPhone 14 Pro Max (D-185) only partly tests the 30 fps target for mid-range phones from about 2021 (D-123). |
| D-187 | Benchmark timing | The owner postpones the benchmark tooling and benchmark runs until later; no time was given. (Consequence, not part of the decision: D-157 puts the benchmarks in build step 2, so by D-157 and I-036, build step 3 waits for them unless the owner decides otherwise.) |

## Approved decisions — UI/UX (2026-12-13)

| ID | Topic | Decision |
| --- | --- | --- |
| D-188 | UI/UX questions | The owner accepted the recommended option of all 24 questions in the UI/UX Specification draft (`09-ui-ux-specification.md`, section 12, UX-Q-01 to UX-Q-24). The owner was shown a one-line summary of each recommendation, with a link to the full text, and accepted them all. The answers are listed below. Details that were in the full text but not in the summary were confirmed by D-189. |
| D-189 | UI/UX details and document approval | The owner confirmed every detail listed below as not shown in the summary ("yes confirm all"), and approved the UI/UX Specification (`09-ui-ux-specification.md`) for merging (D-154). |

### UI/UX answers (D-188)

Each answer gives the full recommended option. Where it says more than the summary the owner saw, or less, the difference is listed below the table; the owner confirmed these (D-189).

| Question | Answer |
| --- | --- |
| UX-Q-01 | The info panel becomes a bottom sheet below 768 CSS px of width. |
| UX-Q-02 | The prototype layout stays: the scene fills the screen; readout top left; scale bar, controls and journey tape along the bottom; info panel on the right on desktop. |
| UX-Q-03 | One settings panel behind a gear button holds the default level, reduced motion, quality, observed / present-day and uncertainty outlines. The mute control stays visible. |
| UX-Q-04 | A menu button opens the pages, each over the paused scene. A Credits page in the app lists every third-party asset with its licence and credit line, generated from the manifest. The cosmological model is named on the About page and in the panels of objects whose distances depend on it. |
| UX-Q-05 | Text is at least 12 px anywhere, 15 px for panel body text, 22 px for the scientific readout. The readout keeps its plain line; parsecs move to the info panel. |
| UX-Q-06 | #A7B0BE joins the palette as secondary text. Panels are at least 80% opaque near-black, every text on the scene gets such a backing, and meaningful graphics use off-white or cyan, not cool grey. |
| UX-Q-07 | Status and provenance are shown as text badges with a small icon and a word, in palette colours, plus a dashed outline in the scene for Inferred, Hypothesis and Disputed objects. |
| UX-Q-08 | Journey-tape ticks that would overlap merge into one that opens a short list; every tick has at least a 24 × 24 px target. |
| UX-Q-09 | A provenance change shows a one-line notice under the readout for about 3 seconds, also announced to screen readers. |
| UX-Q-10 | Hotspots are small cyan rings with at least a 24 × 24 px target, pulsing once when they appear (not in reduced-motion mode). |
| UX-Q-11 | No dragging to move the view sideways; hotspots and the tape move it. |
| UX-Q-12 | Tapping or clicking a label or object opens its panel; this pauses autoplay, and a "Resume tour" button continues it. |
| UX-Q-13 | The level switch is a three-part segmented control at the top of the panel; the first choice becomes the remembered default. The panel shows full dimensions or shape axes, where recorded, at intermediate and advanced level. |
| UX-Q-14 | The first-visit opening lasts at most 15 seconds, with a visible Skip button (Escape also skips); hints disappear after the first zoom. |
| UX-Q-15 | The phone bottom sheet has three states (peek, half, full), reachable by dragging or by buttons. |
| UX-Q-16 | Comparison shows the objects in one row at true scale, largest on the right; on phones the row scrolls sideways. |
| UX-Q-17 | Captions sit bottom centre above the journey tape, at least 16 px, on an 80% opaque near-black box, at most two lines. |
| UX-Q-18 | Interface sounds play only for button presses and arrival at a path stop, quietly. |
| UX-Q-19 | A share button sits in each info panel and in comparison mode, plus "Share this view" in the menu. |
| UX-Q-20 | The scene is hidden from screen readers; the view is announced politely when it settles, and every object is reachable as a button on the tape and in the label list. |
| UX-Q-21 | Primary controls on touch screens are at least 44 × 44 px; every target is at least 24 × 24 px. |
| UX-Q-22 | Devices without WebGL 2 see a plain page that also suggests updating the browser and links to the About and glossary pages. |
| UX-Q-23 | Loading shows a thin cyan progress line at the top, with "Loading" for screen readers; the opening starts when the scene is ready. |
| UX-Q-24 | Offline, an object whose image is not cached is drawn without it, with the note "Image not available offline". |

Details in the full text that the summary did not show (**confirmed by the owner, D-189**):

- UX-Q-02: the info panel sits on the right on desktop.
- UX-Q-03: the settings panel holds the default level, reduced motion, quality, observed / present-day and uncertainty outlines.
- UX-Q-04: pages open over the paused scene; the Credits page lists every third-party asset with its licence and credit line, generated from the manifest; the cosmological model is also named on the About page.
- UX-Q-05: 22 px for the scientific readout; the readout keeps its plain line.
- UX-Q-06: #A7B0BE joins the palette as secondary text; panels are at least 80% opaque, in near-black; every text on the scene gets such a backing.
- UX-Q-07: palette colours only; the dashed outline is only for Inferred, Hypothesis and Disputed objects.
- UX-Q-08: every tick has at least a 24 × 24 px target.
- UX-Q-09: the notice sits under the readout and is announced to screen readers.
- UX-Q-10: at least a 24 × 24 px target; no pulse in reduced-motion mode.
- UX-Q-11: the view stays centred on the path or the chosen side trip; hotspots and the tape are the ways to move sideways.
- UX-Q-12: tapping or clicking a label or object opens its panel.
- UX-Q-13: the switch sits at the top of the panel; the first choice becomes the remembered default; the panel shows "full dimensions or shape axes, where recorded" (the summary said only full dimensions).
- UX-Q-14: Escape also skips; hints disappear after the first zoom.
- UX-Q-15: the three states are named peek, half and full; the peek state shows name, size and status.
- UX-Q-16: largest object on the right; on phones the row scrolls sideways.
- UX-Q-17: above the journey tape, on an 80% opaque near-black box, at most two lines.
- UX-Q-18: the sounds are quiet.
- UX-Q-19: "Share this view" in the menu.
- UX-Q-20: the scene is hidden from screen readers; the announcement is polite (it does not interrupt) and gives the field of view and the labelled objects; every object is reachable as a button on the tape and in the label list.
- UX-Q-21: the 44 × 44 px minimum applies on touch screens only (the summary did not give this condition).
- UX-Q-22: the page suggests updating the browser and links to the About and glossary pages.
- UX-Q-23: the progress line is cyan and sits at the top; "Loading" for screen readers; the opening starts when the scene is ready.
- UX-Q-24: the note reads "Image not available offline".

## Implications and notes — Conflict resolutions

- **Everything pushed is public (D-178).** The decision log, documents, data and history can be read by anyone. Personal details stay out of the repository. GitHub Actions minutes stay free and unlimited for a public repository, which fits D-177.
- **The 1% promise is narrower (D-179).** The guarantee covers the central circle at the focus depth. Elsewhere, objects can be up to about 7% larger in the corners of square screens.
- **Two kinds of commits (D-180).** Human contributors still sign off with `git commit -s`. AI-written commits are identified by `Co-Authored-By`, and the owner's merge approval stands in place of a sign-off.
- **New conflict C-6 (D-180 versus D-154).** D-154 lets internal-only changes merge after checks and AI review, without the owner. D-180 says AI-written commits merge only with the owner's approval. Almost all code is AI-written, so both cannot hold as written. Recorded as C-6 in `inferred-decisions.md` for the owner to resolve. **Resolved by D-182:** option (b).
- **The phone is newer than D-123's reference phone (D-185).** D-123 sets 30 fps on mid-range phones from about 2021. The iPhone 14 Pro Max (2022) is a flagship model, faster than such phones, so reaching 30 fps on it does not show that a 2021 mid-range phone does. The phone target is only partly tested, as the Round 17 note warned. **Accepted by the owner (D-186).**
- **Only Apple's browser engine is tested on a real phone (D-185, D-150).** Browsers on iPhones use Apple's WebKit engine almost without exception; Apple has allowed other engines only in some regions, starting with the EU in 2024. Android browsers are covered only by automated tests and emulation, and Android graphics hardware is not tested on a real device: emulation runs on the computer's own graphics card.
- **What the computer tests (D-185).** The i5-6600K (2015, 4 cores) is an older processor, but the GTX 1070 (2016) was an upper-tier graphics card, and many later entry-level cards are slower. An estimate, not a measurement: if the 60 fps desktop target holds on this computer, that shows it on mid-to-upper desktop graphics, not on low-end graphics cards or integrated graphics.
- **Mirror ban needs a list (D-181).** The validator can only reject domains it names. Mirrors not on the list are caught only in review.

## Implications and scientific notes — Round 1

The Round 1 decisions are consistent. Their biggest effect is that the "one real world" journey (D-014) makes accuracy of representation, not just of numbers, the central challenge. The figures below are approximate and come from general knowledge; they will be sourced in Round 2.

- **Below visible light, nothing has an ordinary "look".** Visible light spans roughly 380–750 nm. Smaller structures, such as viruses, molecules, atoms and nuclei, cannot be seen in color the way a human sees a hand. Atoms also have no hard surface. From roughly the cell scale inward, the world must be rendered as labelled scientific representations (D-008).
- **Inward and outward paths need specific locations.** For example: a hand, skin, a cell, DNA, an atom, a nucleus, a proton, quarks. Each step should be a real, defensible place. Quarks and electrons have no measured size, only upper limits (D-006).
- **Some outward views cannot be photographed.** We are inside the Milky Way, so any view of it from outside is a reconstruction from survey data. The edge of the observable universe is a horizon set by light travel time, not a physical boundary.
- **Cinematic does not mean invented scenery (D-007).** Space between objects is mostly empty. The "believable world" must not add nebulae, debris or detail that is not there.
- **3D across \~62 orders of magnitude on phones is the largest technical risk (D-010, D-013).** Standard 32-bit graphics floats hold about 7 significant decimal digits. A single coordinate system cannot span this range, so special techniques will be needed (Round 12).
- **Content workload is large (D-003, D-013).** Each object needs three explanation levels and sourced values with uncertainty. A scientific review process must be defined.
- **The owner does not code (D-017).** Documents, task specs and automated tests must be explicit enough that the owner can approve work without reading code.
- **Public reach and zero cost conflict later, not now (D-011, D-016).** Public hosting may involve bandwidth and storage costs, and measuring reach needs analytics with privacy implications. Rounds 10 and 14 cover this.
- **Open licensing constrains assets (D-012).** Every image, model and dataset must have a license compatible with open release. Licenses vary by agency and by image and will be checked in Round 9.

## Implications and scientific notes — Round 2

The Round 2 decisions are consistent with Round 1. Two need attention in Round 3.

- **The unknown gap is about half of the inward journey (D-020).** From a human (\~1 m) to the Planck length is about 35 orders of magnitude; about 16 of those have nothing known to show. At constant pacing, users will spend roughly 45% of the inward zoom in marked empty space. How users control speed is a Round 3 question.
- **The outward path passes through the atmosphere, but Earth systems are out of scope (D-023).** Round 3 needs to decide whether the atmosphere is shown only as scenery, or labelled.
- **The starting place should be chosen partly by data availability (D-021).** The zoom from a person to Earth needs high-resolution, openly licensed imagery and terrain for that exact place. Availability varies by country and is not yet verified.
- **The CMB map needs a license check (D-022).** CMB maps exist from NASA (WMAP) and ESA (Planck); ESA terms vary by product.
- **The 'as observed' toggle needs cosmology calculations (D-030).** Each galaxy needs both a light-travel and a present-day distance, computed from a stated cosmological model. This is standard physics but adds work in Round 12.
- **Hybrid positions need a data pipeline (D-029).** Gaia, SDSS, 2MRS and Cosmicflows-4 are large catalogues; selecting, licensing and shrinking them for phones is significant work.
- **Black holes have no surface to measure (D-023).** Their size is usually given as the event-horizon radius, and the Event Horizon Telescope images are reconstructions. Labelling rules come in Round 5.

## Implications and scientific notes — Round 3

The Round 3 decisions are consistent with earlier rounds. Two earlier tensions are resolved: speed control keeps the full gap (D-020, D-032), and a fixed camera still renders a true 3D world (D-013, D-033).

- **Autoplay will spend a long stretch in the gap.** At constant pacing, roughly 45% of an inward autoplay is dark space (D-020, D-031). Total autoplay length and pacing need defining.
- **A fixed angle simplifies the hardest engineering.** No user rotation means fewer views to render and fewer ways to break the illusion, which helps phone performance.
- **Hotspots and labels compete for screen space (D-034, D-037).** Hotspots and labels need a combined design so the cinematic view stays clean, especially on phones.
- **Electron clouds are calculated, not observed (D-040).** Hydrogen's orbitals are exact solutions; larger atoms use approximations. These visuals are labelled scientific reconstructions.
- **An accurate atmosphere needs light-scattering rendering (D-043).** This is a known technique, but it adds GPU cost on phones.
- **Comparison mode reuses the main zoom engine (D-044).** The 'zoom between them' animation is the same machinery as the main journey, which reduces duplicate work.
- **Provenance notices will be frequent on the inward path (D-039).** They must be brief and unobtrusive to keep the film-like feel.

## Implications and scientific notes — Round 4

The Round 4 decisions are consistent with earlier rounds. Their main effect is that content creation, not code, becomes the largest workload.

- **Each object is a substantial piece of research.** Three levels × four sections = 12 written sections per object, plus measurement records, history and media records. For 40–80 objects that is roughly 480–960 reviewed text sections (D-026, D-055).
- **Explanations must be original writing (D-061, D-012).** Source values are facts and can be reused, but source text often cannot. For example, PDB-101 article text is copyrighted. Nothing can be copied into the open dataset.
- **Two rules still need writing (D-046, D-051).** One is the rule for choosing a headline value when sources disagree. The other defines what a 'typical' value means for a representative type: median, common range, or reference specimen. Both are Round 5 topics.
- **Change history implies an approval step (D-060).** Someone must be recorded as approving each change. While the owner is the only person, that is the owner; the workflow comes in Round 13.
- **External identifiers make automated cross-checking possible (D-047).** Wikidata is CC0, so it is safe for linking, though it is not a primary source for values.
- **Translation-ready and mass-ready choices cost little now (D-048, D-053).** They affect the data structure, not the Version 1.0 research load.

## Implications and scientific notes — Round 5

One contradiction was found and resolved: "don't record review status" conflicted with yearly re-checks, so review status is recorded internally and not shown (D-068). One significant risk remains.

- **Risk: no independent expert review (D-067).** Automated checks catch structural errors (units, nesting, broken links), not wrong but plausible science. AI-written content can contain confident errors that a non-specialist may not spot. This works against the credibility success measure (D-016) and the sourcing differentiator (D-013). It is not a contradiction, and can be revisited before public launch. It will appear in the risk register.
- **The per-object AI note must describe review honestly (D-073).** It should state that content is AI-researched and owner-approved, not expert-reviewed.
- **Standards values are sometimes nominal, not measured (D-064).** The IAU nominal solar radius (695,700 km) is a defined conversion constant; the measured photosphere radius is 695,658 ± 140 km. The headline rule must label nominal values as such.
- **Automated checks need network access (D-072).** External cross-checks and link checks must reach sites like wikidata.org and doi.org. This session's network blocked many of them, which the development environment must allow.
- **Strict sourcing will make some everyday objects harder (D-063).** Buildings, vehicles and animals often lack peer-reviewed size data. Tier 2 sources with written justification will carry much of the human-scale content.

## Implications and notes — Round 6

The Round 6 decisions are consistent with earlier rounds.

- **Free voice options need verifying (D-080).** No-cost possibilities appear to include the browser's built-in speech synthesis and open-source text-to-speech engines. Quality, voice licenses and device support are unverified and will be checked in Round 8–9. A synthetic voice must be covered by the AI disclosure (D-073).
- **The glossary and misconception notes are more content to write and check (D-077, D-078).** Misconception callouts should cite evidence that the misconception is common, not just assert it.
- **'Learn more' links fall under the sourcing and link-check rules (D-063, D-072).**
- **The default level is stored on the device (D-074).** This needs no user account, consistent with the absence of accounts so far.

## Implications and notes — Round 7

One contradiction was found and resolved: "no search" versus "search in comparison mode" became search only inside comparison mode (D-081).

- **The app needs a way to travel to a distant object anyway.** Shareable links (D-084) and "similar in size" suggestions (D-086) can point to objects far from the current view. Whether the camera flies there through the scales or jumps directly is not yet decided.
- **Finding a specific object may be hard without search or a browse list.** With 40–80 objects this is manageable, but the browse-panel decision is still open.
- **Links only work for the owner while the app is private (D-011).** They become useful at public launch.

## Implications and notes — Round 8–9

The Round 8–9 decisions are consistent with earlier rounds.

- **Sound on by default needs a visible control (D-093, D-092).** WCAG requires a way to pause or stop audio that plays automatically. Browsers also block sound until the user's first tap, so the music begins with the opening sequence.
- **Translucent panels must keep text contrast over bright scenes (D-087, D-092).** Skin, Earth and the Sun are bright; panel opacity must be high enough to keep AA contrast everywhere.
- **Kokoro's training-data terms and the phonemizer license need re-checking (D-099).** The phonemizer it can use (espeak-ng) is GPL-3; it is used only when generating audio, not shipped. The synthetic voice falls under the AI disclosure (D-073).
- **The human-scale start must be modelled (D-102, D-096).** Even the best open imagery (\~60 cm in the US) is too coarse for the first few metres, so ground and surroundings near the person are code-built reconstructions.
- **Code-built reconstructions rely on owner review only (D-096, D-067).** Cells and organelles built from references carry the same accuracy risk noted in Round 5.
- **Every asset needs a license entry (D-057).** Code, CC BY project assets, NASA public-domain images and CC BY music each carry different credit duties.

## Implications and notes — Round 10

The Round 10 decisions are consistent with earlier rounds.

- **No accounts removes a whole category of work and risk (D-103).** There is no personal data, password handling or account deletion to build.
- **Reporters need a repository-site account (D-104).** Some members of the public will not report errors because of this.
- **The owner is the single approver for everything (D-105, D-067).** Public contributions may arrive faster than one person can judge the science.
- **Contributions need clear license terms (D-105, D-097).** Contributors must agree their work is released under the project's licenses; the mechanism is decided in Round 15–16.
- **'No cookie banner' depends on jurisdiction (D-106).** Cookie-free aggregate analytics usually avoids consent banners, but this is not legal advice and should be confirmed before launch.

## Implications and notes — Round 11

The Round 11 decisions are consistent with earlier rounds. One decision is deferred: where the private development preview runs.

- **Without an online preview, the owner can only review on the development computer (open item).** Since the owner approves work by looking at results rather than code, a viewable private preview matters, especially for testing on phones.
- **Git commits must carry the change record (D-060, D-113).** Each data change needs a reason and approver in a consistent commit format. Last-checked dates (D-068) are stored in the object files.
- **The atmosphere add-on is beta (D-117).** If it proves unstable, a simpler custom atmosphere is the fallback.
- **The start-location imagery must come from a free path (D-102, D-117).** NAIP on AWS charges the downloader; the USGS National Map download is free. Any paid download requires approval.
- **WebGPU is a planned later change (D-109).** It must not be assumed by early code.
- **Installed web apps on iPhones may lose cached data (D-115).** Safari can clear storage after a week of non-use, so offline content may need re-downloading.

## Implications and notes — Round 12

One mismatch was found and resolved: constant pacing and equal durations could not both hold, so pacing was kept and durations differ (D-129).

- **Real-device benchmarks need real devices (D-123, D-124).** This strengthens the case for a private online preview the owner can open on their own phones (open item).
- **The inward autoplay spends about 1 minute 50 seconds in the unknown gap (D-129, D-020).** The explanatory notes in the gap (D-041) must carry that stretch.
- **Two depth methods mean two code paths to test (D-119).** Devices without reversed-Z (some Android GPUs, older Firefox) must be part of the test plan.
- **Present-day distances are model outputs (D-122, D-030).** The 'as now' toggle shows values that depend on the Planck 2018 parameters and are labelled as such.
- **The 1% scale test is automatable (D-121).** A headless browser can measure rendered sizes against the dataset at many zoom levels.
- **Delegation changes the approval workflow (D-128).** The technical specification becomes a major approval point; it must list every delegated decision clearly.

## Implications and notes — Round 13

The Round 13 decisions are consistent with earlier rounds, and the deferred preview question is resolved (D-138).

- **The owner needs a free Cloudflare account (D-138).** The owner creates it; no payment details or spending are involved, but the free Access limit (50 users) and terms should be re-checked.
- **The owner's review time is the main throughput limit (D-130, D-132).** Version 1.0 means roughly 40–80 object reviews, plus re-reviews after requested changes.
- **Automatic publishing has a single human check (D-137, D-067).** After launch, the owner's approval is the only human step between a change and the public site, so the automated checks must be strong.
- **The publishing block must not trap urgent fixes (D-135).** The dataset must always stay valid, so one incomplete record cannot hold up an unrelated correction.
- **Import scripts need network access from the automated checks (D-136, D-072).** GitHub's automation can reach public APIs; the scripts' sources must still meet the citation rules.

## Implications and notes — Round 14

The Round 14 decisions are consistent with earlier rounds. One trade-off will surface at launch.

- **A $0 launch on Cloudflare constrains large files (D-142, D-143).** Free static hosting allows files up to 25 MiB and 20,000 files per version. Cloudflare's free large-file storage reportedly needs a custom domain for production use. If the launch budget stays $0, imagery, terrain and star data must be packaged to fit those limits.
- **Sustainability depends on free tiers (D-141, D-143).** Free-tier terms can change. The host-agnostic build (D-111) keeps moving hosts possible.
- **Licenses are now complete (D-097, D-145, D-146, D-147).** Code MIT; assets, texts and dataset CC BY 4.0; third-party items under their own terms, enforced by the publishing block (D-135).
- **A rename is cheap only before launch (D-148).** Links, the repository name and the dataset citation all carry the name once public.

## Implications and notes — Round 15–16

The Round 15–16 decisions are consistent with the earlier rounds. Approving tasks up front (D-160) fits with merging internal changes automatically (D-154, confirmed for AI-written changes by D-182): the owner approves what will be done, then sees only the visible results.

- **The owner has many approvals to give (D-132, D-154, D-160).** Every task, visible change and object needs a decision. If this becomes a bottleneck, task approvals can still be batched per milestone.
- **An AI review is not a human code review (D-152).** It lowers risk, but it shares blind spots with code written by AI. This goes in the risk register.
- **Device coverage depends on the owner's own devices (D-150).** There is no device lab, so the variety of Android graphics hardware is tested mainly through emulation. One example is phones that lack reversed-Z support.
- **Visual-regression baselines count as visible changes (D-149, D-154).** The owner approves each new baseline screenshot.

## Open questions

No contradictions remain after Round 17. These items are unresolved and will be raised in later rounds.

- [x] Exact starting site: UT Austin, near the UT Tower (D-164); the standing point and imagery coverage are checked in the path draft
- [ ] Exact path stops and Version 1.0 side trips: an AI draft for owner approval (D-165), in progress
- [x] Gap notes: 3–4 at key thresholds (D-166); the wording comes with the path draft
- [x] Benchmark devices: Intel Core i5-6600K with a GeForce GTX 1070, and an iPhone 14 Pro Max (D-185)
- [x] Phone target (D-123): partial testing on the iPhone 14 Pro Max accepted (D-186)
- [ ] Benchmarks (D-157 step 2): postponed by the owner (D-187)
- [x] Repository visibility: public during development (D-178)
- [x] Scale accuracy region: central circle at the focus depth (D-179)
- [x] DCO sign-off: human contributors only (D-180)
- [ ] Wikipedia mirrors banned (D-181); list of domains chosen by the AI under D-183 (I-037), pending owner review
- [ ] Build order (conflict C-2): decided by the AI under D-183 (I-036), pending owner review
- [x] Merge approval for AI-written internal changes: standing approval under D-154 (D-182)
- [x] Browsing: ticks on the journey tape (D-168)
- [x] Label layout: beside objects with leader lines (D-169)
- [x] Font: Inter (D-170)
- [ ] Owner creates a free Cloudflare account at the start of build step 2 (D-138)
- [x] Change-record format: in the technical specification (D-128, D-133)
- [x] Expert review: none, confirmed (D-167)
- [x] Network access: named hosts approved by the owner (D-172)
- [ ] Name and trademark search before public launch, method set (D-173)
- [ ] Re-check of provisional research on official pages, once hosts are allowed (D-172)
- [x] Launch budget: decided at launch (D-174)

## Final review package (approved, D-161)

This section assembles the approved decisions into one package, which the owner approved as written (D-161). Approving it does **not** authorize development. Under D-112, no repository is created and no code is written until the owner explicitly authorizes development.

### 1. Proposed Version 1.0 scope

**Journey**

- Continuous logarithmic zoom over about 62 orders of magnitude. It starts at a human at one fixed real site in the USA (D-021, D-102).
- The outward main path ends at the cosmic microwave background horizon; the observable universe is about 8.8 × 10^26 m across.
- One inward path runs through fingertip skin down to the Planck length (1.616255 × 10^-35 m), including the dark unknown gap with markers (D-019, D-020, D-022, D-041).
- 40–80 objects across the main paths and a few side trips (D-025, D-026). Earth systems are excluded (D-023). Hypothetical objects are shown with status labels (D-024).

**Motion and camera**

- A cinematic camera at a fixed angle over a rich 3D world, with objects shown in context (D-007, D-033).
- Free zoom (scroll, pinch, keys) at a constant logarithmic speed, plus fast flight to distant objects (D-031, D-125, D-127).
- Autoplay tours: outward about 3 min; inward about 3 min 50 s, including about 1 min 50 s for the gap. There is a speed control, and the unknown gap is never skipped (D-031, D-032, D-075, D-129).

**Object information**

- Every object has a headline value with alternative definitions, uncertainty, a status label and a provenance label (D-008, D-028, D-050, D-052, D-054).
- The text follows a fixed structure: What it is / How big / How we know / Why it matters. It comes at 3 explanation levels, with misconception callouts, an inline glossary with its own page, and learn-more links (D-003, D-055, D-074–D-079).

**Comparison mode**

- True-scale comparison of up to 5 objects, with search, starter comparisons, shareable links and suggestions (D-081–D-086).

**Interface**

- Minimal instrument style using the Deep Space Neutral palette, dark only (D-087–D-090).
- Scale bar, scientific notation and journey tape; hotspot markers and key labels; side panel on desktop, bottom sheet on phones (D-034–D-038).

**Audio**

- Ambient sound plays by default, with a visible mute button.
- Kokoro-82M narration with captions; CC0 or CC BY music (D-080, D-093, D-099, D-101).

**Accessibility, platforms and privacy**

- WCAG 2.2 AA and reduced motion (D-091, D-092).
- Desktop and phones; installable, with partial offline use; automatic quality tiers with a manual override (D-010, D-094, D-115).
- No accounts. Privacy-friendly aggregate analytics. Errors are reported through repository issues (D-103–D-106).

**Explicitly outside Version 1.0**

- Mass and other quantities (the data model is ready for them) and further inward paths (D-019, D-027, D-053).
- Earth systems, favourites, light mode, translations (the text is translation-ready), and interactive demos, quizzes and classroom materials (D-023, D-048, D-079, D-089).
- An admin app, crash monitoring and donations (D-131, D-139, D-144).
- The public launch itself (D-158).

### 2. Remaining unresolved decisions

All fourteen items are in the open-questions list above. They are grouped by the point where each blocks work.

- **Before the prototype (build step 2):** the real devices to benchmark; the owner's free Cloudflare account for the private preview; network access for automated checks and imports.
- **Before the path content (steps 3–4):** the exact US start site; the exact path stops and 1.0 side trips; the wording and pacing of the gap notes.
- **Before the panels and interface (step 5):** the browse panel; the hotspot and label layout; the font family.
- **Inside the technical spec:** the exact change-record format.
- **Before public launch (step 8):** whether to add expert review; the name and trademark search; the launch budget and domain; re-checking research on official pages, including Kokoro's training-data terms.

### 3. Risks

| Area | Risk | Current mitigation |
| --- | --- | --- |
| Technical | Keeping 62 orders of magnitude precise enough on graphics hardware. | Nested scale frames and camera-relative rendering (D-118). The prototype comes first, with 1% scale tests (D-121, D-157). |
| Technical | Phone performance: point budgets and 30 fps or more on mid-range phones from about 2021. | Automatic quality tiers; budgets set from benchmarks (D-094, D-123, D-124). |
| Technical | Reversed-Z depth needs EXT\_clip\_control, which some phones lack. | Logarithmic-depth fallback (D-119), which costs some performance. |
| Technical | @takram/three-atmosphere is still in beta. | Pinned versions (D-151); the atmosphere is scenery only (D-043). |
| Technical | The owner does not code, and every line is written by AI. | Strict agent rules, tests, an independent AI review and the owner checking visible results (D-149–D-155). An AI review is not a human code review. |
| Scientific | No independent expert review (D-067), against the credibility success measure (D-016). | Tiered sources, the wording guide, automated cross-checks and AI disclosure (D-063–D-073). Expert review before launch is still an open option. |
| Scientific | Much of the research is graded provisional, because official hosts were blocked in this environment. | Re-check on official pages before values are published (open item). |
| Scientific | Measurements change, and hypothetical or theoretical items could be read as fact. | Re-checks on new editions, yearly and on report (D-069); status labels and the Theoretical scale (D-054). |
| Financial | The $0 plan depends on free tiers whose limits can change; large assets press on hosting file-size limits. | Host-agnostic build (D-111); each cost approved item by item (D-141); launch budget decided at launch (D-142). |
| Legal | Third-party licenses are mixed (AMNH restrictive terms, PDG editions before 2024 non-commercial, ESA mixed). | Openly licensed sources only (D-095). The build refuses to publish any asset without its license or credit (D-135). Third-party licenses are listed per item (D-146), and a complete license manifest is required for 1.0 (D-159). |
| Legal | The name "Cosmic Scale" may conflict with existing marks; Kokoro's training-data terms are unverified. | Trademark search before launch (D-148); Kokoro re-check (open item). |
| Operational | A single approver: many approvals, and the project depends on one person. | Small tasks; internal changes merge automatically (D-182); weekly summary (D-154, D-160). |

### 4. Conflicting requirements

None are outstanding. All eight contradictions found during the interview were resolved by the owner. Two tensions remain without being contradictions:

- credibility versus having no expert review;
- a rich 3D world versus frame rates on mid-range phones.

### 5. Proposed architecture

The site is fully static, with no server code (D-107). It is built with TypeScript, Vite, React and react-three-fiber over three.js, on WebGL 2, with WebGPU later (D-108–D-110).

**Content pipeline**

- Object files (one YAML or JSON file per object), checked by a JSON Schema and packaged with Frictionless Data Package v2 (D-113).
- Import scripts and manual research feed the files (D-136).
- Four automated checks run on every change (D-072).
- A review page shows each object for owner approval (D-130, D-132).
- A changelog is generated from the change record (D-133).

**Build pipeline**

- Validate the dataset, then compile it into runtime bundles: an object index and octree tiles for point clouds.
- Build the site, then run the tests (D-149).
- Deploy to Cloudflare: a private preview behind Cloudflare Access, and the launch host later (D-138, D-143).
- Large files are kept outside git (D-114).

**Scale engine**

- Nested scale frames and camera-relative rendering.
- Reversed-Z depth with a logarithmic fallback.
- The current level and its neighbours are drawn at once (D-118–D-120).

**Scene**

- Level-of-detail point clouds.
- Earth with the takram atmosphere and USGS imagery.
- Molecules built from PDB data.
- Electron clouds, with labelled historical models.
- The WMAP CMB map.
- Real catalogue positions for stars and galaxies, with labelled generated fill.
- Fades based on on-screen pixel size (D-029, D-040, D-100, D-102, D-116, D-117, D-126).

**Camera director**

- Free zoom, eased autoplay tours and fast flight (D-125, D-127, D-129).

**Interface layer (React)**

- Scale bar, scientific notation and journey tape.
- Hotspots, panels and the bottom sheet.
- Comparison mode, glossary and settings.

**Other services**

- Audio: ambient sound, narration and captions.
- Quality-tier manager.
- Service worker for installation and offline use.
- Privacy-friendly analytics.

### 6. Proposed documentation structure

The documents are drafted as Claude Docs until a repository exists. After that they move into the repository as Markdown (D-156). Because the site is static with no server, there is no database or server API. The brief's "Database Schema" therefore becomes the Object Dataset Specification. The "API Specification" becomes a short Data and URL Interfaces document, covering the dataset package format and the shareable-link format. This substitution is a proposal and needs approval.

| # | Document | Main content |
| --- | --- | --- |
| 1 | Product Vision | Purpose, audience, success measures |
| 2 | Product Requirements (PRD) | Version 1.0 features, out-of-scope list |
| 3 | Software Requirements Specification | Testable requirements with IDs that trace back to D-IDs |
| 4 | Scientific Accuracy Standards | Source tiers, headline rule, uncertainty, status labels, wording guide |
| 5 | Object Dataset Specification | Schema, fields, measurement record, relations, Frictionless package |
| 6 | Math and Rendering Specification | Scale frames, precision, depth, motion curves, 1% tolerance tests |
| 7 | Technical Design and System Architecture | Modules, data flow, build pipeline, performance budgets |
| 8 | Data and URL Interfaces | Runtime bundle formats, share-link format |
| 9 | UI/UX Specification | Layouts, components, palette, typography, motion |
| 10 | Accessibility Requirements | WCAG 2.2 AA mapping, reduced motion, captions |
| 11 | Security Specification | Static baseline (D-151) |
| 12 | Content Management Plan | Workflow, review page, re-check schedule, change record |
| 13 | QA and Test Plan | Test types, browser matrix, benchmark devices |
| 14 | Infrastructure and Deployment Plan | Cloudflare preview and launch, free-tier limits |
| 15 | Licensing and Attribution Manifest | Every third-party asset and its license |
| 16 | Roadmap | Build steps with exit criteria |
| 17 | Implementation Task Backlog | Small tasks in the D-160 format |
| 18 | AI Coding Agent Instructions | The rules file (D-155) |
| 19 | Requirements Traceability Matrix | D-ID → requirement → task → test |
| 20 | Decision Log | This document |
| 21 | Risk Register | The risks above, with owners and reviews |
| 22 | Release Acceptance Criteria | The D-159 checklist |

### 7. Proposed roadmap

The phases follow the D-157 build order. No dates or timeline have been decided.

1. **Documents.** Write the 22 documents and resolve the open items each one needs. Exit: the owner approves the documents and explicitly authorizes development.
2. **Technical prototype.** Full-range zoom with placeholder objects. Exit: the 1% scale tests pass across the whole range, and the benchmark devices reach their targets (or the budgets are adjusted with owner approval).
3. **Outward path.** Its objects are approved and rendered.
4. **Inward path.** This includes the gap.
5. **Panels, education and comparison.**
6. **Audio, accessibility and polish.**
7. **Private Version 1.0.** Exit: the D-159 checklist and the owner's sign-off.
8. **Public launch.** A separate decision, after the name search, launch budget and research re-checks.

After 1.0, the candidates are mass and other quantities, more inward paths, translations, WebGPU, and possibly donations. None of these is approved.

### 8. Proposed Version 1.0 requirements

Version 1.0 consists of the scope in section 1, built to the decisions D-001–D-160. It is accepted by the D-159 checklist:

- all automated tests pass, including the 1% scale and science checks;
- performance targets are met on the benchmark devices;
- the WCAG 2.2 AA audit passes;
- the owner has approved every object;
- the license manifest is complete;
- the owner gives final sign-off.

The detailed, testable requirements will be written in the SRS (document 3), and each will trace to its D-IDs.

## Research: existing scale visualizations

No single Cosmic Scale feature is unprecedented. The combination appears to be uncommon: a connected 3D world covering both micro and macro scales, per-value sources with uncertainty, three explanation levels, and a provenance label on every visual.

**How this was verified:** the session's network blocked most product sites (htwins.net, neal.fun, openspaceproject.com, Wikipedia). Findings come from search-result summaries, not the pages themselves, so treat them as provisional until re-checked.

| Product | Range | Style | Sources or uncertainty shown | Cost |
| --- | --- | --- | --- | --- |
| The Scale of the Universe 2 (Cary Huang; remastered web version) | Micro and macro | 2D images side by side, slider zoom | None found | Free |
| Universe in a Nutshell (Kurzgesagt, 2020) | 10^-35 to 10^26 m | 2D illustrated continuous zoom, mobile app | None found | Paid app |
| Cosmic Eye (Danail Obreschkow) | Subatomic to observable universe | Continuous zoom; real photos where possible, renders elsewhere | General real-versus-rendered statement only | Paid app |
| Powers of Ten (Eames Office, 1977) | Roughly 10^-16 to 10^24 m | Film, continuous zoom | No | Free to view |
| Size of Space / Size of Life (Neal Agarwal, neal.fun) | Macro only / DNA to blue whale | 2D scrolling comparison | Not verified | Free |
| Cell Size and Scale (University of Utah, Learn.Genetics) | Coffee bean to carbon atom | 2D slider | Not verified | Free |
| OpenSpace (AMNH, Linköping University and others) | Macro only | True 3D, needs a dedicated GPU, desktop and planetarium | Built on documented catalogues | Free, open source |
| Gaia Sky (Heidelberg University) | Macro only | True 3D, desktop | Gaia catalogue | Free, MPL-2.0 |
| Celestia (community) | Macro only | 3D, desktop | Not verified | Free, GPL |
| NASA's Eyes (JPL) | Solar system and beyond | Real-time 3D in the browser | Mission data | Free |
| Universe Sandbox (Giant Army) | Macro only | 3D physics simulator | Not verified | Paid |
| Small recent WebGL projects (2025–26) | Claim full range | 3D WebGL | Quality not verified | Varies |

**What this means for the differentiators (D-013):**

- **Full-range continuous zoom:** already done in 2D (Universe in a Nutshell, Scale of the Universe, Cosmic Eye). Not new on its own.
- **Connected 3D world across micro and macro:** rare. Serious 3D engines are macro only, and full-range tools are 2D. A few small WebGL projects claim it, so "first" would be an unsafe claim.
- **Per-value sources with uncertainty:** not found in any consumer tool. Likely a genuine differentiator.
- **Three explanation levels:** not found. Likely a genuine differentiator.
- **Provenance label on every visual:** only a general statement in Cosmic Eye. Likely distinctive.
- **Mobile web and comparison mode:** common. Expected, not differentiating.

## Research: sizes along the main zoom path

From the Planck length (1.616 × 10^-35 m) to the observable universe's diameter (about 8.8 × 10^26 m) is 61.7 orders of magnitude. Many points on the path have no single "true" size, so each value below is labelled by how well it is known.

**How this was verified:** primary sites (NIST, arXiv, NASA fact sheets) were blocked by this session's network. Values come from search extracts of the linked pages, not full reads. They are working figures for planning, not yet approved data for the app.

| Item | Approx. size (m) | Range or uncertainty | Status | Source |
| --- | --- | --- | --- | --- |
| Planck length | 1.616255e-35 | ±1.8e-40 | Established as a constant; its role as a "minimum length" is a hypothesis | [NIST CODATA](https://physics.nist.gov/cgi-bin/cuu/Value?plkl), [Fermilab](https://fnal.gov/pub/today/archive/archive_2013/today13-11-01_NutshellReadMore.html) |
| Quark radius | < 4.3e-19 | 95% confidence limit (ZEUS, 2016) | Upper limit; no measured size | [arXiv:1604.01280](https://arxiv.org/pdf/1604.01280) |
| Electron radius | < 2.8e-19 (collider) | Indirect limits much smaller, model-dependent | Upper limit; no measured size | [arXiv:hep-ph/0002172](https://arxiv.org/pdf/hep-ph/0002172) |
| Proton charge radius | 8.4075e-16 | ±6.4e-19 | Established; small residual tension debated | [PDG](https://pdglive.lbl.gov/view/S016CR) |
| Carbon-12 nucleus | \~2.7e-15 | Rule-of-thumb formula; measured values differ | Estimate | [IAEA radii](https://www-nds.iaea.org/radii) |
| Bohr radius | 5.29177e-11 | Very precise | Established (digits to re-check) | [NIST CODATA](https://physics.nist.gov/cgi-bin/cuu/Value?bohrrada0) |
| Carbon atom | 7.6e-11 (covalent) to 1.7e-10 (van der Waals) | Depends on definition | Definition-dependent | [WebElements](https://winter.group.shef.ac.uk/webelements/carbon/atom_sizes.html) |
| DNA double helix diameter | \~2.0e-9 | 2.0–2.37 nm | Established, definition-dependent | [BioNumbers](https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100668) |
| Viruses | 1.4e-8 to 1.5e-6 | Smallest capsids to Pithovirus | Established (extremes) | [PMC 5371801](https://pmc.ncbi.nlm.nih.gov/articles/5371801) |
| Visible light wavelength | 3.8e-7 to 7.5e-7 | Edges vary by convention | Definition-dependent | [CIE](https://cie.co.at/node/6625) |
| Red blood cell | \~7.5e-6 | 6.2–8.2 µm | Established (range) | [BioNumbers](https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100798) |
| Skin surface cell | \~3e-5 | 25–50 µm | Established (range) | [SCC library](https://library.scconline.org/23pooid/15) |
| Adult human height | \~1.5–1.8 | Varies by population | Established (population means) | [NCD-RisC, eLife 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4961475) |
| Earth mean radius | 6.3710088e6 | Equatorial 6378.137 km, polar 6356.752 km | Established | [IAG GRS80](https://iag.dgfi.tum.de/media/archives/HB2000/part4/grs80_corr.htm) |
| Earth–Moon distance | 3.844e8 | Varies \~357,000–407,000 km | Established (semimajor axis) | [NASA fact sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html) |
| Sun radius | 6.957e8 | Nominal value | Definition (IAU 2015) | [IAU B3](https://www.iau.org/common/Uploaded%20files/IAUGA2015-Resolution-B3-recommended-nominal-conversion.pdf) |
| Heliopause | \~1.8e13 | 119–122 au where Voyagers crossed | Measured at two points | [JPL](https://www.jpl.nasa.gov/news/how-do-we-know-when-voyager-reaches-interstellar-space/) |
| Oort cloud | \~1.5e16 (outer) | \~1,000 to \~100,000 au | Inferred; never observed | [NASA](https://science.nasa.gov/resource/oort-cloud-and-scale-of-the-solar-system-infographic/) |
| Proxima Centauri distance | 4.0175e16 | Very precise (Gaia DR3) | Established | [A&A 2025](https://www.aanda.org/articles/aa/full_html/2025/08/aa53728-25/T2.html) |
| Sun to Galactic Centre | 2.553e20 | 8.275 kpc ± \~0.03 | Established | [MPE GRAVITY](https://www.mpe.mpg.de/6588951/The-black-hole) |
| Milky Way | \~8.3e20 (optical) to \~9e21 (halo radius) | Disk edge unknown | Definition-dependent | [A&A 2018](https://www.aanda.org/articles/aa/full_html/2018/04/aa32880-18/aa32880-18.html), [arXiv:2002.09497](https://arxiv.org/abs/2002.09497v2) |
| Local Group | \~6e22 (diameter) | Radius 0.9–1.2 Mpc | Estimate | [arXiv:1709.09420](https://arxiv.org/abs/1709.09420v2) |
| Laniakea Supercluster | \~4.9e24 | \~160 Mpc; boundary set by galaxy flows | Estimate, definition-dependent | [Tully et al. 2014, Nature](https://www.nature.com/articles/nature13674) |
| Largest claimed structures | 2–3 Gpc claimed | Existence disputed | Hypothesis | [arXiv:2008.03679](https://arxiv.org/abs/2008.03679) |
| Observable universe | \~8.8e26 (diameter) | Depends on cosmological model | Estimate (ΛCDM, Planck 2018) | [Planck 2018 VI](https://www.aanda.org/10.1051/0004-6361/201833910) |

**Wording rules suggested by the research (for approval in Round 5):** call the Planck length "the scale where quantum gravity is expected to matter", not "the smallest possible length". Call electrons and quarks "no measured size; smaller than X". Call the Oort cloud "inferred". The observable universe is 46.5 billion light-years in radius, not 13.8.

## Research: data and image sources

Real, usable sources exist for every major scale, and most publish uncertainties. Licensing is the constraint: some sources are not compatible with fully open release (D-012) and would have to be avoided or cleared.

**How this was verified:** most official hosts were blocked by this session's network. Licenses below come mainly from search extracts of official pages; each must be re-checked on the page itself before any asset or dataset is used.

| Domain | Source | Provides | Uncertainties | License or terms |
| --- | --- | --- | --- | --- |
| Constants | NIST CODATA 2022 | Planck length, Bohr radius, proton radius, others | Yes | Values are facts; cite NIST and CODATA 2022 |
| Particle physics | Particle Data Group (2024 edition onward) | Masses, radii, limits; REST API, Python package, SQLite files | Yes | CC BY 4.0 (the 2022 edition was non-commercial) |
| Solar system | NASA JPL Solar System Dynamics APIs | Planet and small-body sizes, orbits | Yes (1-sigma) | No explicit license; US government data, cite |
| Solar system | NASA NSSDCA fact sheets | Radius, mass, density | No | No explicit license; cite |
| Stars | ESA Gaia DR3 | Star radii, distances, positions | Yes (percentiles) | Conflicting terms found (free with credit vs. non-commercial); needs clarification |
| Catalogues | CDS SIMBAD / VizieR | Cross-matched catalogues | Varies | Per catalogue; acknowledgement required |
| Exoplanets | NASA Exoplanet Archive | Planet radii and masses, TAP API | Yes | Acknowledgement and DOI citation |
| Galaxies | NED, HyperLEDA | Diameters, distances | Often | No explicit license found |
| Large-scale structure | SDSS, 2MRS, Cosmicflows-4 | Galaxy positions and distances for the zoom out | Yes | SDSS public domain with credit; others per catalogue |
| Large-scale structure | AMNH Digital Universe | Ready-made 3D positional atlas | n/a | Restrictive: no modified public redistribution without permission |
| Cosmology | Planck 2018 results | Parameters behind the observable-universe size | Yes | Paper citable; archive terms unclear |
| Molecules | RCSB Protein Data Bank | Atomic structures for molecules and proteins | Resolution data | CC0 |
| Molecules | PDB-101 Molecule of the Month | Scientific illustrations | n/a | Images CC BY 4.0; text copyrighted |
| Proteins | UniProt | Protein lengths and masses | n/a | CC BY 4.0 |
| Cells | BioNumbers (Harvard) | Cell and organelle sizes | Sometimes | No license found; cite values individually |
| Earth | USGS, GEBCO | Elevations, ocean depths | Varies | Public domain with credit |
| Aggregator | Wikidata | Many values with references | Some | CC0 |
| Images | NASA, JPL | Photos, renders | n/a | Generally public domain; logos and third-party images excluded |
| Images | ESO, NOIRLab, ESA/Hubble, ESA/Webb | Telescope images | n/a | CC BY 4.0 with visible credit |
| Images | ESA (esa.int) | Mission images | n/a | CC BY-SA 3.0 IGO only where stated; otherwise restricted |
| Images | Wikimedia Commons | Mixed | n/a | Per file (CC0, CC BY, CC BY-SA) |
| 3D models | NASA 3D Resources | Spacecraft and planet models | n/a | Stated free and without copyright |
| 3D models | NIH 3D, Smithsonian Open Access | Biological and object models | n/a | Per item; only items marked CC0 are unrestricted |

**Licensing implications for D-012 (fully open source):**

- Every asset and value needs its own stored record: source URL, license and credit line.
- Share-alike assets (some ESA and Commons images) must be kept separate from the core dataset.
- Avoid non-commercial sources (older PDG editions, possibly some ESA archive data) unless the project's license choice allows them.
- Do not use AMNH Digital Universe in modified form. Building positional data from Gaia, SDSS, 2MRS and Cosmicflows-4 is possible but much more work.
- Agency logos must never appear, and nothing may imply endorsement.
- The safest core sources are CC0, public domain and CC BY 4.0: PDB, Wikidata, USGS, GEBCO, most NASA material, PDG 2024+, UniProt, ESO, NOIRLab, ESA/Hubble, ESA/Webb.

## Research: free voice, CMB map, music and imagery

Free, open-licensed options exist for each need. Findings come mostly from repository pages and search extracts (several official hosts were blocked) and must be re-checked before use.

| Need | Usable | Avoid | Notes |
| --- | --- | --- | --- |
| Narration voice | Kokoro-82M (Apache-2.0); Piper with public-domain or CC0 voices (e.g. LJ Speech); MeloTTS (MIT) | XTTS-v2 (non-commercial), F5-TTS weights (CC BY-NC), Piper voices derived from 'lessac' (research-only data) | Browser speech is free but inconsistent across devices and cannot be recorded |
| CMB map | NASA WMAP images (credit NASA/WMAP Science Team) | Planck Legacy Archive data (CC BY-NC) | ESA Planck image usable only as a CC BY-SA 3.0 IGO asset |
| Music | Kevin MacLeod/incompetech (CC BY 4.0); Freesound and OpenGameArt items marked CC0 or CC BY | Pixabay (custom license bans redistributing raw files); any NC or ND tracks | Credits file required |
| Aerial imagery and terrain | USA: NAIP (\~60 cm) + USGS 3DEP lidar, public domain. Netherlands: 8–25 cm, CC BY 4.0. France: IGN 20 cm, Etalab 2.0 | EOX Sentinel-2 cloudless 2018+ (CC BY-NC-SA) | Global zoom-out: Sentinel-2 (10 m), Copernicus DEM, NASA Blue Marble |

## Research: web stack, hosting and data

Everything approved so far can run as a fully static website, with no server, at zero cost during private development. Package versions and licenses were read directly from the npm registry; hosting terms come mostly from search extracts and must be re-checked.

| Area | Findings | Caveats |
| --- | --- | --- |
| Static vs server | Scene, panels, links, audio, captions and dataset download are all plain files. Checks run in CI. | A server would only be needed for an account-free error form or custom per-view preview images. |
| Front-end frameworks (all MIT) | Vite + TypeScript + three.js; React + react-three-fiber; Svelte + Threlte; Vue + TresJS; Astro for static pages. | Animation state must stay outside the UI framework to avoid per-frame slowdowns. |
| Hosting | GitHub Pages: 1 GB site, \~100 GB/month soft bandwidth, free for public repos only. Cloudflare Workers static assets: unlimited free requests, 20,000 files, 25 MiB per file. Cloudflare R2: 10 GB free storage, free egress. | Vercel Hobby is non-commercial only. Netlify Free pauses sites when credits run out. R2 in production likely needs a paid custom domain (\~$10/yr, unverified). |
| Private development for free | Local development; or Cloudflare deployment behind Cloudflare Access (free for up to 50 users). | GitHub Pages cannot serve private repositories on the free plan. |
| Repository | GitHub private repositories; free Actions minutes in public repos; Git LFS \~10 GiB on free plans. | A reported Oct 2026 change to private-repo Actions billing is unconfirmed. Large binaries should stay out of git. |
| Data format | One YAML/JSON file per object in git, validated by JSON Schema in CI. The build generates app JSON and a Frictionless Data Package v2 for download. | Git history doubles as the change history. In-browser SQLite is unnecessary at 40–80 objects. |
| Analytics (cookie-free) | Cloudflare Web Analytics (free); GoatCounter (free for non-commercial); Umami (free tier or self-host). | Plausible has no free cloud plan. |
| Offline | Realistic for app shell, data, captions and narration; imagery cached on demand only. | Safari may clear caches after 7 days of non-use. |
| Start-location imagery | USGS National Map services are public domain. 3DEP 1 m elevation is available as cloud-optimized files. | NAIP on AWS is requester-pays, so it must be downloaded once, processed and self-hosted. |

## Research: 3D rendering and extreme scale

three.js on WebGL 2 is the most mature, widely supported basis, and the 62-orders-of-magnitude range is solvable only with nested per-scale coordinate frames. Browser support data was read directly from MDN's compatibility data (Dec 2026); coverage percentages and some library claims are from search extracts.

| Topic | Finding | Caveat |
| --- | --- | --- |
| WebGL 2 | Supported by every current major browser on desktop and mobile. | Global coverage figure (>95%) not re-checked. |
| WebGPU | Chrome/Edge (desktop, Android 12+), Safari 26 (macOS, iOS), Samsung Internet 25. About 84% global coverage (third-party figure). | Firefox lacks it on Intel Macs, Linux and Android. |
| three.js (MIT) | v0.187, Oct 2026. Most used and documented. WebGL renderer \~133 KB gzipped; WebGPU renderer \~222 KB and falls back to WebGL 2 automatically. | WebGPU renderer still labelled experimental. |
| Alternatives | Babylon.js (Apache-2.0), PlayCanvas (MIT). CesiumJS (Apache-2.0) is globe-focused. | Cesium ion's free tier is non-commercial. |
| Molecules | Mol\* (MIT) and NGL (MIT) exist. | Mol\* runs its own WebGL context and cannot easily share a scene; building molecules inside three.js from PDB data is simpler. |
| Atmosphere | @takram/three-atmosphere (MIT, three.js port of Bruneton's BSD method; works from space). | Beta software. |
| Number precision | Float32 has \~7.2 digits: 0.5 m steps at Earth's radius, 16 km at 1 au. Even float64 (\~16 digits) cannot span 10^61.7. | Nested frames are required regardless of precision. |
| Proven techniques | Power-scaled coordinates (Fu & Hanson, IEEE TVCG 2007); OpenSpace's Dynamic Scene Graph (Axelsson et al., Computer Graphics Forum 2017); camera-relative rendering; reversed-Z or logarithmic depth. | Reversed-Z needs an extension missing on some Android GPUs and in Firefox before v159. |
| Star point clouds | Octree level-of-detail tiles streamed by on-screen size (Gaia Sky, Potree approach). | Phone point limits unknown; estimate \~0.3–2 million; must be tested on real devices. |

## Revision history

| Date | Change |
| --- | --- |
| 2026-12-13 | D-189 recorded: the D-188 details confirmed; the UI/UX Specification approved. |
| 2026-12-13 | D-188 recorded: all 24 UI/UX recommendations accepted. |
| 2026-12-13 | D-186 and D-187 recorded: partial phone coverage accepted; benchmarks postponed. |
| 2026-12-13 | D-185 recorded: benchmark devices named; C-5 resolved; I-038 superseded. |
| 2026-12-13 | D-182 to D-184 recorded: C-6 resolved; remaining open items delegated to the AI (choices I-036 to I-038, pending owner review); benchmark computer partly named. |
| 2026-12-13 | Conflict resolutions recorded: D-178 to D-181. C-1, C-3 and C-4 resolved; D-012, D-112, D-121 and D-147 amended; D-063 extended. |
| 2026-12-13 | Round 13 recorded: D-130 to D-140; Round 14: D-141 to D-148; Round 15–16: D-149 to D-160. Interview complete. Final review package added and approved: D-161 to D-163. Round 17 recorded: D-164 to D-174. Resolved the deferred private-preview question (D-138). |
| 2026-12-13 | Round 12 recorded: D-118 to D-129. Resolved the pacing-versus-duration mismatch (D-129). |
| 2026-12-13 | Round 11 recorded: D-107 to D-117. Research added on web stack, hosting, data and 3D rendering. |
| 2026-12-13 | Round 10 recorded: D-103 to D-106. |
| 2026-12-13 | Round 8–9 recorded: D-087 to D-102. Research added on free voice, CMB map, music and imagery. |
| 2026-12-13 | Round 7 recorded: D-081 to D-086. Resolved the search contradiction (D-081). |
| 2026-12-13 | Round 6 recorded: D-074 to D-080. |
| 2026-12-13 | Round 5 recorded: D-062 to D-073. Rounds 8–9 and 15–16 merged. Resolved the review-status contradiction (D-068). |
| 2026-12-13 | Round 4 recorded: D-046 to D-061. |
| 2026-12-13 | Round 3 recorded: D-031 to D-045. Clarified that the fixed camera angle keeps a fully 3D world. |
| 2026-12-13 | Round 2 recorded: D-019 to D-030. D-014 refined so inward paths are user-selectable. Research added on existing tools, path sizes and data sources. |
| 2026-12-13 | Round 1 recorded: D-001 to D-018. Clarifications resolved the private-versus-open-source and tone questions, and how comparisons fit with the continuous world. |
