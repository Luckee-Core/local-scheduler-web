---
paths:
  - "src/app/**"
---

# `src/app/` — routes

Read: [002](../../.cursor/architecture/002-component-composition.md), [008 – Detail page routing](../../.cursor/architecture/008-detail-page-routing.md).

- `page.tsx` is thin: import **one** package entry and render it.
- **No** `[id]` dynamic segments. Detail = `src/app/{entity}-detail-page/page.tsx` reading `current*` from Redux; no `useParams`/`useSearchParams` for ids.
