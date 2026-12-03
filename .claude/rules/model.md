---
paths:
  - "src/model/**"
---

# `src/model/` — persisted entity types

Read: [011 – Domain models](../../.cursor/architecture/011-domain-models.md).

- `src/model/{entity}/index.ts` (singular kebab-case), exported from `src/model/index.ts`, created **before** dumps/API clients/packages.
- Row types, status unions, `EMPTY_*` defaults, create/update params. Never declare row types in packages, API clients, or slices.
- Field names match `local-scheduler-express-server/src/model/` (scheduled-task, scheduler-run).
