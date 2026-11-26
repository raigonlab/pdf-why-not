# Architecture

## Principles

1. **Local-first.** All PDF work happens on the user's device. There is no backend.
2. **Untrusted input.** Every file is hostile until validated (`src/security/`).
3. **One door per dangerous thing.** PDF.js is only reached through `src/lib/pdfjs.ts`; file intake only through `src/security/fileValidation.ts`.
4. **Shared core, thin shells.** The same code runs on the web and, later, inside Tauri. Platform differences (file open/save, share) live behind small adapters.

## Layers

```
src/
├── config/      Product identity and hard limits (single source of truth)
├── security/    Validation, filename sanitization, error codes, CSP (pure, fully tested)
├── lib/         Wrappers around third-party engines (PDF.js now, pdf-lib in Phase 4)
├── features/    (Phase 2+) reader, organizer, scanner — UI + feature logic
├── platform/    (Phase 2+) adapters: open/save/share for web, later Tauri and Drive
└── ui/          (Phase 2) design-system components
```

Rules of thumb:

- `security/` and `config/` import nothing from React or the UI.
- `features/` never imports `pdfjs-dist` or `pdf-lib` directly — only `lib/`.
- Heavy work (parsing, rendering, merging, image processing) runs in Web Workers when it can block the UI.

## Document model (planned, Phase 4+)

Edits are kept as a list of operations on top of the original bytes (reorder, rotate, delete, overlays). The original file is never mutated; a new PDF is produced only on save/export. This makes undo/redo a matter of moving through the operation list.

## Platform adapters (planned)

| Capability | Web                                            | Desktop (Tauri)                          |
| ---------- | ---------------------------------------------- | ---------------------------------------- |
| Open       | `<input type=file>`, drag & drop               | Native dialog, scoped to the chosen file |
| Save       | Download (sanitized name)                      | Native save dialog                       |
| Share      | Web Share API (e.g. "Save to Drive" on mobile) | —                                        |
| Cloud      | Google Drive API, opt-in (Phase 6)             | Same                                     |

## Decisions

Architectural decisions are recorded in [docs/adr/](adr/).
