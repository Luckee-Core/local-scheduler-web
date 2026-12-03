# 036 — Direct browser calls to the local scheduler API

## Status

Accepted

## Context

The Luckee web convention (`web.proxy.same_origin`) routes browser traffic through same-origin Next route handlers (`src/app/api/**/route.ts`) that proxy to API express, so secrets and gateway headers stay server-side (e.g. `my-business-context-web/src/app/api/_shared/proxy-to-express.ts`).

`local-scheduler-web` is a desktop-only dashboard for `local-scheduler-express-server`, which binds `127.0.0.1:3022`, has no auth, sends no secrets to the browser and is never exposed through the gateway (express ADR 009, 014).

## Decision

- The browser calls the scheduler API **directly**: thunks → `src/api/{domain}/*` → `src/api/_shared/request-api.ts` → `${API_BASE_URL}/api/...`.
- `API_BASE_URL` comes from `src/config/api.ts`: `NEXT_PUBLIC_API_URL` (trailing slash stripped) or `http://127.0.0.1:3022`. It must stay a loopback URL.
- No `src/app/api/` route handlers are required; express keeps open `cors()` for this.
- Never add secrets to `NEXT_PUBLIC_*`. If the scheduler ever gains auth, moves off this Mac, or goes behind the gateway, switch to the same-origin proxy pattern and supersede this ADR.

## Consequences

- AGENTS.md's template line "Handlers in `src/app/api/**/route.ts`" does not apply here.
- `/adr-audit` should not report the missing proxy; it should report any non-loopback default or any fetch outside `request-api.ts`.

## Related

- [004 – API integration](./004-api-integration.md)
- [015 – No SQL functions](./015-no-sql-functions.md)
