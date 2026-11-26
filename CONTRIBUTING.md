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

## Commit messages

Short, readable, in English, following [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<optional area>): <what changed, in under ~60 characters>
```

| Type       | Use for                                             |
| ---------- | --------------------------------------------------- |
| `feat`     | A new feature (`feat(reader): add page thumbnails`) |
| `fix`      | A bug fix (`fix(security): reject empty files`)     |
| `docs`     | Documentation only                                  |
| `test`     | Tests only                                          |
| `refactor` | Code change that doesn't change behavior            |
| `chore`    | Tooling, dependencies, config                       |
| `ci`       | GitHub Actions                                      |

One logical change per commit. If the _why_ isn't obvious, explain it in the commit body.

## Development log

Every task gets an entry in [docs/DEVLOG.md](docs/DEVLOG.md): what was done, what went wrong and how it was fixed. Keep it plain language. Mistakes are worth documenting.

## Pull requests

- Keep PRs focused; one change per PR.
- Add tests for logic, especially anything in `src/security/` or PDF processing.
- Describe what changed and how you tested it.
- Architectural changes: add a short decision record in `docs/adr/`.
- Add a DEVLOG entry, and a CHANGELOG entry for user-visible changes.

## Licensing

By contributing, you agree your contributions are licensed under the [AGPL-3.0](LICENSE).
