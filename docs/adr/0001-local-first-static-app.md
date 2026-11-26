# ADR 0001 — Local-first static web app

**Status:** Accepted (Phase 1)

## Context

The product promise is "free and private". Server-side processing costs money per user and requires trusting us with documents.

## Decision

Ship a static single-page app with no backend. All parsing, rendering and editing happen in the browser using PDF.js and pdf-lib, with heavy work in Web Workers. Desktop builds will wrap the same app with Tauri.

## Consequences

- Hosting is free on static hosts; privacy is verifiable by reading the code and the CSP (`connect-src 'self'`).
- We are bounded by device memory → hard limits in `src/config/app.ts`.
- Some features are hard without a server, notably real **compression** (pdf-lib cannot re-encode images). Compression is out of the MVP; options are lossy rasterization or a WebAssembly build of qpdf (Apache-2.0). Ghostscript (AGPL) is license-compatible but large.
