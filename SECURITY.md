# Security Policy

PDF Why Not? handles people's documents, so we take security and privacy seriously.

## Reporting a vulnerability

**Please do not open a public issue for security problems.**

Report privately through GitHub: **Security → Report a vulnerability** on this repository
(<https://github.com/raigonlab/pdf-why-not/security/advisories/new>).

Please include steps to reproduce and, if possible, a minimal sample file **without personal data**. We aim to acknowledge reports within 7 days and will credit you in the advisory unless you prefer otherwise.

## Supported versions

Only the latest release on `main` receives security fixes while the project is pre-1.0.

## Security model

### Threat model

Any PDF a user opens may be malicious. We assume files can be malformed, oversized, crafted to exhaust memory, or contain JavaScript, actions, links, attachments and exotic image formats.

### Protections

| Area           | Protection                                                                                                                                                                                                            |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| File intake    | Magic-byte check (`%PDF-`), not extension/MIME. Size, page-count and batch limits enforced before parsing (`src/config/app.ts`).                                                                                      |
| Parsing        | PDF.js runs in a Web Worker. XFA disabled. Image-size cap against decompression bombs. No network fetching on behalf of the document.                                                                                 |
| Active content | Embedded PDF JavaScript is never executed (the PDF.js scripting sandbox is not loaded). Actions/links are not followed automatically. Attachments are never opened automatically.                                     |
| Web app        | Strict CSP (`src/security/csp.ts`): no `unsafe-eval`, no `unsafe-inline` scripts, `object-src 'none'`, `frame-ancestors 'none'`. Lint rules forbid `eval`, `new Function`, `dangerouslySetInnerHTML` and `innerHTML`. |
| Downloads      | Output filenames are sanitized (no paths, reserved names, control or bidi characters).                                                                                                                                |
| Errors         | User-facing errors are generic codes; no file contents, paths or stack traces.                                                                                                                                        |
| Privacy        | No analytics, no telemetry, no third-party requests. Document contents and metadata are never logged or sent anywhere.                                                                                                |
| Supply chain   | Exact-pinned dependencies, lockfile, `npm ci --ignore-scripts` in CI, Dependabot, dependency review on PRs, CodeQL, `npm audit`. GitHub Actions pinned to commit SHAs.                                                |

### Known exceptions (documented on purpose)

- `'wasm-unsafe-eval'` in `script-src`: PDF.js uses WebAssembly to decode some image formats. This allows compiling WebAssembly only, not JavaScript `eval`.
- Phase 6 (Google Drive) will add Google's origins to the CSP explicitly. Drive access will be opt-in, use the minimal `drive.file` scope, and upload directly from the browser to Google.

### Desktop (planned)

The Tauri build will use a minimal capability set, scoped filesystem access to user-chosen files only, no shell execution, and validated IPC inputs.

## For maintainers — repository settings

Enable in **Settings → Code security**: Dependabot alerts and security updates, secret scanning **with push protection**, CodeQL (workflow included), private vulnerability reporting. Protect `main` and require the CI checks to pass.
