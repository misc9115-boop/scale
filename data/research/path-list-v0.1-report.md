# Object list draft v0.1 — research report

Written up by the lead agent from the research subagent's report on 2026-12-13. The data lives in `objects.yaml` (46 entries).

## Counts
- 23 outward objects, 12 inward objects (the Planck-length marker included), 11 side trips.
- Verification: 28 verified-official-page, 15 pointer-only, 3 unverified-memory.
- Some sizes are simple derivations from verified inputs (2 × radius, 2 × distance, angle × distance). Each one is marked "derived in this draft" in its notes.

## Deviations the owner needs to decide
1. **The water molecule is a side trip, not on the main path.** At 0.28 nm it is smaller than the carbon atom's van der Waals diameter (0.34 nm). The main path runs DNA → carbon atom → carbon-12 nucleus → proton.
2. **The Planck entry uses `kind: marker`.** This value is not on the approved list of kinds.
3. **There are two candidate outer endpoints:** the CMB last-scattering surface (8.6e26 m) and the particle horizon (8.8e26 m). The approved range end is 8.8e26 m (the particle horizon).
4. **The quark headline size is a diameter, 8.6e-19 m**, so that it matches the other entries. The limit that was actually published is on the radius, 4.3e-19 m (ZEUS 2016, arXiv:1604.01280, 95% CL).

## Gap notes (draft, D-170: 3–4 notes)
- **G1, at about 4 × 10⁻¹⁹ m: entering the unknown.** Quarks have no measured size; the only result is an upper limit. Source: ZEUS 2016, arXiv:1604.01280. Verified.
- **G2, at about 10⁻²⁰ m: the deepest experimental reach.** These are LHC compositeness limits of about 9–36 TeV, from PDG 2024, "Searches for Quark and Lepton Compositeness". The TeV limits are verified. The conversion to metres (ħc/Λ ≈ 7e-21 to 2e-20 m) was derived by the agent and depends on the model, so it is good to an order of magnitude only.
- **G3, at 10⁻³⁴ to 10⁻³⁵ m: where quantum gravity is expected to matter.** Source: Hossenfelder 2013, Living Rev. Relativity 16, 2 (arXiv:1203.6191). Verified.
- **G4, at 1.616255 × 10⁻³⁵ m: the Planck length.** It is not the size of anything. Value from CODATA 2022 via NIST, unchanged since 2018. Verified. The gap width of 16.4 decades was derived by the agent.

## Starting point
- **Suggested spot:** the South Mall lawn, at about 30.2850 N, 97.7394 W (±50 m).
  - This is an estimate, about 120 m south of the Main Building.
  - The Main Building coordinates (30.2861 N, 97.7393 W) come from Wikipedia only, so they are pointer-only.
  - The spot has not been checked against imagery.
- **NAIP and USGS 3DEP coverage could not be checked.** tnmaccess.nationalmap.gov is not on the allowed host list, and usgs.gov returned 403.

## Re-checks
- **Proton radius, 0.84075(64) fm: confirmed.** NIST now serves CODATA 2022 with the same value, so cite CODATA 2022 (arXiv:2409.03787).
- **Quark radius limit, 4.3e-19 m: confirmed** (ZEUS 2016).
- **Distance to the Galactic Centre, R0 = 8275 ± 9 (stat) ± 33 (sys) pc: confirmed.** Source: GRAVITY 2021, A&A 647, A59. PDG 2024 adopts the same value.
- **Planck 2018 H0 = 67.4 ± 0.5: confirmed** (arXiv:1807.06209).
- **Kokoro-82M is licensed Apache-2.0.**
  - The model card says it was trained on permissive or non-copyrighted audio. That includes CC BY sources (Koniwa, CC BY 3.0; SIWIS, CC BY 4.0) and synthetic audio from closed TTS providers.
  - The CC BY sources may require attribution, and the closed-provider synthetic audio may raise questions under those providers' terms. This is not legal advice.

## Not verified on an official page
- **Unverified (from memory only):**
  - person height, 1.7 m
  - fingertip width, 1.6 cm
  - water molecule size, 0.28 nm
- **Pointer-only:**
  - UT Tower height, 307 ft
  - campus area, 431 acres
  - Austin area
  - Texas extent
  - width of the contiguous USA
  - epidermis thickness
  - corneocyte size
  - nucleus diameter
  - the 30 nm fibre (its existence is disputed)
  - nucleosome
  - DNA diameter
  - carbon van der Waals radius
  - red blood cell size
  - E. coli size
  - Crab Nebula angular size
- **Journal references the agent cited from memory and did not see:** the ZEUS PLB page, the CODATA 2022 RMP reference, Goodwin+ 1998, Bar-On+ (eLife) and Karachentsev+ 2009 (MNRAS).

## Sources that could not be reached
- NCBI Bookshelf and PMC (blocked by a reCAPTCHA page)
- usgs.gov (returned 403)
- SIMBAD (down)
- the IAU resolution URLs (returned 404)
- publisher sites
