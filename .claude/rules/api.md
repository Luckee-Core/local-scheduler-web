---
paths:
  - "src/api/**"
  - "src/config/api.ts"
---

# `src/api/` — HTTP clients

Read: [004 – API integration](../../.cursor/architecture/004-api-integration.md), [036 – Direct local API](../../.cursor/architecture/036-direct-local-api.md).

- All outbound HTTP lives here; components never import `src/api` — only thunks do.
- Every call goes through `src/api/_shared/request-api.ts` with `API_BASE_URL` from `src/config/api.ts` (local scheduler on `http://127.0.0.1:3022`). Never throws; returns `{ success, data | error, httpStatus }`.
- One client folder per domain (`tasks/`, `runs/`); typed request/response.
- Never put secrets in `NEXT_PUBLIC_*`. The scheduler API has no auth because it is loopback-only — never point `NEXT_PUBLIC_API_URL` at a non-loopback host.
