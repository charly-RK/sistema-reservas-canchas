---
name: git-workflow
description: Branch naming, commit message format and push rules; use for any branch, commit or push work
---

# Git workflow

## Branches
- Format `type/short-name`: lowercase kebab-case, English, 1 to 4 words, at most 30 characters.
- Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf`, `ci`, `hotfix`.
- The same feature uses the SAME branch name in every repository (back, front, others).
- Examples: `feat/credit-notes`, `fix/invoice-date`, `docs/erp-guide`.
- No emojis, no personal names, no ticket-number-only names.

## Commits
```
type: short summary in imperative mood (at most 72 characters)

Body in English explaining WHAT changed and WHY:
- Migrations: what each one creates or alters and how to apply it.
- Scripts: what they do and when to run them.
- Configuration: new environment variables or changed defaults.
- Breaking changes and follow-up work.
```
- One focused change per commit; do not mix a refactor with a feature.
- Subject lowercase after the type, no trailing period.
- No emojis. No AI attribution lines.
- Never commit secrets, `.env`, build output or dependencies.

## Before committing
1. Review `git status` and `git diff`; stage only files that belong to the change.
2. Make sure no ignored or sensitive file is staged.
3. Build, lint and tests that apply pass.

## Pushing
- Push the branch you are working on; confirm the remote is the intended one.
- Never force push or rewrite shared history unless the owner explicitly asks.
- Do not use `--no-verify` unless the owner explicitly allows it.
- Pull requests are not created unless the owner asks.
