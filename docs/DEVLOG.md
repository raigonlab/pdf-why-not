# Development log

A plain-language diary of how PDF Why Not? is being built: what was done in each task, **what went wrong, and how it was fixed**. Mistakes are kept on purpose — they're often the most useful part for anyone learning from or contributing to the project.

Newest entries first. Each entry links to the phase in the [roadmap](../README.md#roadmap).

---

## Phase 1 — Foundations and security

**Date:** 2026-11-25 · **Commit:** `6500ad5`

### What was done

- Set up the project: React 19, strict TypeScript, Vite 8, Tailwind 4, Vitest, ESLint, Prettier. Dependency versions are pinned exactly (`.npmrc` → `save-exact`).
- Built the security layer in `src/security/`:
  - Files are accepted only if their first bytes say `%PDF-`. The file name and MIME type are ignored because anyone can fake them.
  - Size, page-count and batch limits are checked _before_ parsing, so a huge file can't crash the tab.
  - Download names are sanitized (no `../`, no Windows reserved names like `CON`, no invisible characters that disguise extensions).
  - Errors shown to users are short codes, never file contents or paths.
- Wrapped PDF.js in a single module (`src/lib/pdfjs.ts`) with safe options. PDF JavaScript never runs.
- Generated the Content Security Policy from one file (`src/security/csp.ts`) and applied it automatically at build time.
- Added GitHub automation: CI, CodeQL, dependency review, Dependabot.
- Wrote the public docs and chose the AGPL-3.0 license.

### Decisions

- **Name:** "PDF Studio" was dropped because it's already a commercial product. All free products of the maintainer use the "Why Not" brand → **PDF Why Not?**
- **License:** AGPL-3.0, so nobody can take the code, close it and sell it.
- **MVP scope:** reader + organizer + scanner first. Editor, desktop apps and compression come later (see `docs/adr/0001`).

### Problems we hit and how we fixed them

1. **`doc.destroy()` doesn't exist in PDF.js 6.**
   TypeScript reported `Property 'destroy' does not exist on type 'PDFDocumentProxy'`. In recent PDF.js versions the document is released through the _loading task_. Fix: keep the task from `getDocument()` and call `task.destroy()`.

2. **PDF.js 6 removed the `isEvalSupported` option.**
   The original plan was to set `isEvalSupported: false`. That option no longer exists because PDF.js 6 doesn't use `eval` at all. We confirmed it in the package and rely on the CSP, which blocks `eval` completely.

3. **ESLint rejected our test style.**
   `() => assertPageCount(0)` returns a `void` expression, which the strict ruleset forbids. Fixed with `eslint --fix` (adds braces).

4. **Vite warned about an import without a file extension.**
   `vite.config.ts` imported `./src/security/csp`. Vite's upcoming native config loader needs the extension. Fixed by importing `./src/security/csp.ts`.

5. **The CSP would break the dev server.**
   Vite's hot reload injects inline scripts, which a strict CSP blocks. The CSP is applied only to production builds (`apply: 'build'` in the Vite plugin).

### Open questions

- `pdf-lib` hasn't had a release since 2022. Decide before Phase 4 whether to switch to the maintained fork `@cantoo/pdf-lib` (see `docs/adr/0002`).

### Housekeeping

- The repository was renamed from `raigonlab/pdf` to `raigonlab/pdf-why-not`, and the local folder to `pdf-why-not`.
