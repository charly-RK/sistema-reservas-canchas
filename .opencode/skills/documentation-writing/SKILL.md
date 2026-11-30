---
name: documentation-writing
description: Writes and updates project documentation in English with a consistent structure, examples and verification tags
---

# Documentation writing

## Where things go
- `README.md`: what the project is, how to run, environment, scripts.
- `docs/architecture.md`: structure, layers, data, cross-cutting rules.
- `docs/decisions/NNNN-title.md`: short decision records (context, decision, consequences).
- `docs/<module>.md`: module behavior and business rules.
- `.env.example`: every environment variable with placeholder values and a comment.

## Style
- English only, no emojis.
- Short sentences. Start with the purpose, then the details.
- Tables for comparisons, fenced code blocks with a language tag.
- For formulas and accounting or business rules, include a worked numeric example that balances.
- State assumptions. Mark unverified facts with `[VERIFY]` and name what must be confirmed.
- Keep sections stable so links do not break.

## Module document template
1. Purpose
2. Concepts and states
3. Rules and formulas
4. Example
5. API or screens involved
6. Tests that protect the behavior
7. Open questions

## Maintenance
- Update docs in the same commit as the code.
- Remove outdated statements instead of adding "deprecated" notes forever.
- When code and docs disagree, fix whichever is wrong and say which in the commit body.
