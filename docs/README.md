# Cosmic Scale documents

The project has 22 documents (D-162). They move into this folder as Markdown (D-156).
Until a document is written and approved, the decision log is the authority.

| # | Document | Status | File |
| --- | --- | --- | --- |
| 1 | Product Vision | Not yet written | — |
| 2 | Product Requirements (PRD) | Not yet written | — |
| 3 | Software Requirements Specification | Not yet written | — |
| 4 | Scientific Accuracy Standards | Not yet written | — |
| 5 | Object Dataset Specification | Not yet written | — |
| 6 | Math and Rendering Specification | Draft for owner approval (D-128) | [`06-math-and-rendering-specification.md`](06-math-and-rendering-specification.md) |
| 7 | Technical Design and System Architecture | Not yet written | — |
| 8 | Data and URL Interfaces | Not yet written | — |
| 9 | UI/UX Specification | Draft for owner approval (D-154); all 24 questions answered (D-188) | [`09-ui-ux-specification.md`](09-ui-ux-specification.md) |
| 10 | Accessibility Requirements | Not yet written | — |
| 11 | Security Specification | Not yet written. The baseline (D-151) is in the CI workflow, `vite.config.ts` and `public/_headers` (added by PR #1). | — |
| 12 | Content Management Plan | Not yet written | — |
| 13 | QA and Test Plan | Not yet written | — |
| 14 | Infrastructure and Deployment Plan | Not yet written | — |
| 15 | Licensing and Attribution Manifest | Not yet written | — |
| 16 | Roadmap | Not yet written. The build order is D-157. | — |
| 17 | Implementation Task Backlog | Not yet written | — |
| 18 | AI Coding Agent Instructions | In use (D-155) | [`../CLAUDE.md`](../CLAUDE.md) |
| 19 | Requirements Traceability Matrix | Not yet written | — |
| 20 | Decision Log | Exported 2026-12-13 | [`decision-log.md`](decision-log.md) |
| 21 | Risk Register | Not yet written. The risks are listed in the decision log's final review package. | — |
| 22 | Release Acceptance Criteria | Not yet written. The checklist is D-159. | — |

Decisions the AI agent made during delegated work, which still need owner review, are in
[`inferred-decisions.md`](inferred-decisions.md).

The decision log is kept as a Claude Doc. The copy here is an export. If the two differ,
the newer revision governs, and the export is refreshed in a pull request.
