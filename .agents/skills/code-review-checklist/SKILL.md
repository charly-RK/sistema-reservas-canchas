---
name: code-review-checklist
description: Checklist to review a diff for correctness, security, tests and convention compliance before committing
---

# Code review checklist

Review the diff in this order and report findings with file and line.

## Correctness
- Does the change do what was asked, and nothing unrelated?
- Edge cases: empty input, zero, negative, very large values, duplicates, concurrency.
- Errors are handled and surfaced, never swallowed silently.
- Transactions wrap operations that must succeed or fail together.

## Data and money (when applicable)
- No floating point for money; rounding policy respected.
- Dates are business dates or timestamps on purpose, with the right time zone.
- Migrations are reversible or clearly documented; unique indexes protect duplicates.

## Security
- No secrets, tokens or personal data in code, logs or fixtures.
- Input validated at the boundary; output escaped for its context.
- Authorization checked on every endpoint; tenant or owner scope enforced.

## Tests
- New behavior and bug fixes have tests; tests fail without the change.
- Tests are deterministic and named after behavior.

## Conventions
- English only, no emojis, no AI attribution.
- Types are strict, no `any`.
- Documentation and `.env.example` updated.
- Commit message follows the format and explains what and why.

## Report
List findings ordered by severity (high, medium, low). Say clearly which checks were not run.
