# Rules for AI coding agents (D-155)

Cosmic Scale is built by AI coding agents; the owner directs and approves but does not write code (D-017).
These rules are mandatory for every agent and every task.

## Never
- Never invent requirements, features, constraints, scientific values, sources, DOIs, URLs or datasets.
  If something is undecided, stop and ask (or, during an approved overnight delegation, record it as
  "Inferred, pending owner review" in `docs/inferred-decisions.md`).
- Never spend money. The budget is **$0** (D-177): no paid services, accounts, trials, purchases or paid APIs.
- Never add external services, accounts, analytics, trackers or network calls that are not approved.
- Never commit secrets, tokens or `.env` files.
- Never use AI image generators (D-096). Models and textures are built in code from scientific data.
- Never cite Wikipedia or Wikidata as a source; they are pointers to primary sources only (D-063).
  Sites that mirror them, and Wikipedia chapter sites, are banned too (D-181).
- Never alter real scientific images beyond cropping and scaling (D-098).

## Always
- Follow the approved documents in `docs/` and the decision log (`docs/decision-log.md`).
- Cite the decision IDs (D-xxx) that each change implements, in the commit message and the pull request.
- Stay inside the scope of the task. One task = one branch = one pull request (D-153, D-160).
- Keep `main` working. Nothing merges until all checks pass and an independent AI review passes (D-152).
- Owner approval is required for user-visible changes and for content objects (D-154).
  Internal-only changes may merge after checks and AI review, and are listed in the weekly summary.
  D-180 may change this for AI-written changes (conflict C-6); until resolved, ask the owner.
- Show precision honestly: never more digits than the uncertainty supports (D-066).
- Keep every scale accurate to within 1% at the focus depth inside the central circle, and keep the
  scale tests passing (D-121, D-179).
- Every third-party asset needs a license and credit entry in the asset manifest (D-135).

## Commands
- `npm ci` — install pinned dependencies
- `npm run dev` — local development server
- `npm run check` — typecheck, lint, data validation and unit tests (must pass before any PR)
- `npm run test:e2e` — Playwright browser tests
- `npm run build` — production build
