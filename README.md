# PDF Why Not?

**Free. Private. Why not?**

Open-source PDF tools that run **entirely in your browser**. Your files are never uploaded anywhere — they don't leave your device.

> 🇧🇷 Ferramentas de PDF grátis e de código aberto que rodam **inteiramente no seu navegador**. Seus arquivos nunca são enviados para servidor nenhum.

> **Status:** early development (Phase 1 — foundations). Not ready for everyday use yet.

## Why

Most "free" PDF websites upload your documents to their servers, add watermarks, show ads or limit you to a few files a day. PDF Why Not? does the work locally, with no account, no tracking and no limits beyond what your device can handle.

## Roadmap

| Phase | Scope                                                                                    | Status  |
| ----- | ---------------------------------------------------------------------------------------- | ------- |
| 1     | Architecture & security foundations                                                      | ✅ Done |
| 2     | Project setup, design system, dashboard                                                  | ⏳ Next |
| 3     | PDF reader (render, navigate, zoom, search, thumbnails)                                  | Planned |
| 4     | Organizer (merge, split, reorder, rotate, delete, extract)                               | Planned |
| 5     | Free camera scanner → PDF, save/share (incl. "Save to Drive" via the system share sheet) | Planned |
| 6     | Direct Google Drive integration (optional, opt-in)                                       | Planned |
| Later | Editor (text overlays, images, shapes, annotations), desktop apps (Tauri), OCR           | Ideas   |

## Tech stack

React · TypeScript (strict) · Vite · Tailwind CSS · [PDF.js](https://mozilla.github.io/pdf.js/) (rendering) · [pdf-lib](https://pdf-lib.js.org/) (manipulation) · Lucide icons · Vitest · ESLint · Prettier. Tauri is planned for desktop builds.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for how it fits together, and [docs/DEVLOG.md](docs/DEVLOG.md) for the story of how it was built (including the mistakes).

## Getting started

Requirements: Node.js 20.19+ (22 recommended) and npm.

```bash
git clone https://github.com/raigonlab/pdf-why-not.git
cd pdf-why-not
npm ci
npm run dev          # http://localhost:5173
```

| Command             | What it does                       |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start the dev server               |
| `npm run build`     | Typecheck and build to `dist/`     |
| `npm run preview`   | Serve the production build locally |
| `npm test`          | Run the test suite                 |
| `npm run typecheck` | TypeScript checks                  |
| `npm run lint`      | ESLint (includes security rules)   |
| `npm run format`    | Format with Prettier               |

The production build is a static site: `dist/` can be hosted on any static host (GitHub Pages, Cloudflare Pages, Netlify). The build emits a `_headers` file with the security headers for hosts that support it.

## Security & privacy

- Documents are processed locally; nothing is uploaded.
- Every file is treated as untrusted: signature check, size and page limits, parsing in a Web Worker.
- Embedded PDF JavaScript is never executed; attachments are never opened automatically.
- Strict Content Security Policy, no `eval`, no raw HTML rendering.
- No analytics, no tracking, no third-party requests.

Details in [SECURITY.md](SECURITY.md). Found a vulnerability? Please report it privately as described there.

## Contributing

Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md).

## License

[GNU AGPL-3.0](LICENSE). You can use, study, modify and share this software. If you distribute a modified version — including running it as a public website — you must publish your source code under the same license.
