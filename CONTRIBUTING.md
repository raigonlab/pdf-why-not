# Contributing to PDF Why Not?

Thanks for helping! Bug reports, ideas, docs, translations and code are all welcome.

## Ground rules

1. **Privacy first.** Features must work locally. Don't add analytics, tracking, remote fonts/CDNs or calls to third-party services. Anything that sends data off the device must be opt-in and discussed in an issue first.
2. **Never commit real documents or secrets.** No personal PDFs, scans, API keys or tokens. Test files must be generated in tests or be synthetic samples with no personal data.
3. **Security rules are not optional.** No `eval`/`new Function`, no `dangerouslySetInnerHTML`/`innerHTML`, all files go through `src/security/` validation, and `src/lib/pdfjs.ts` is the only entry point to PDF.js.
4. **Dependencies need a reason.** Explain in the PR why a new package is needed, and check it's maintained, widely used and AGPL-compatible.

## Development

```bash
npm ci
npm run dev
```

Before opening a PR, run:

```bash
npm run typecheck && npm run lint && npm run format:check && npm test
```

## Pull requests

- Keep PRs focused; one change per PR.
- Add tests for logic, especially anything in `src/security/` or PDF processing.
- Describe what changed and how you tested it.
- Architectural changes: add a short decision record in `docs/adr/`.

## Licensing

By contributing, you agree your contributions are licensed under the [AGPL-3.0](LICENSE).
