# ADR 0002 — PDF engines and hardening

**Status:** Accepted (Phase 1), with one open question

## Decision

- **PDF.js** (Mozilla, Apache-2.0) for parsing and rendering, accessed only via `src/lib/pdfjs.ts` with: worker-based parsing, XFA disabled, image-size cap, no streaming/range/auto-fetch, no system fonts. The scripting sandbox (`pdf.sandbox`) is never loaded, so document JavaScript cannot run. PDF.js ≥ 4.2.67 is required (fix for CVE-2024-4367); we are on 6.x, which also removed `eval` entirely.
- **pdf-lib** (MIT) for manipulation (Phase 4).

## Open question — pdf-lib maintenance

`pdf-lib` 1.17.1 has had no release since 2022. A maintained, API-compatible fork, `@cantoo/pdf-lib` (MIT), is actively released. Decide before Phase 4, after auditing the fork (maintainers, changes, downloads, issues).
