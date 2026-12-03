# local-scheduler-web

Next.js App Router + Redux Toolkit + Tailwind dashboard for the local scheduler. Runs only on the same Mac as `local-scheduler-express-server` (API on `http://127.0.0.1:3022`).

- Dev: `npm run dev` (port 3023) · Build: `npm run build` · Lint: `npm run lint`
- Before any feature, read `.cursor/architecture/README.md` and the ADRs it points to. Path-scoped reminders load from `.claude/rules/` when you touch `src/store`, `src/packages`, `src/api`, `src/model`, or `src/app`.
- The browser calls the scheduler API directly (no `src/app/api` proxy) — see [036](.cursor/architecture/036-direct-local-api.md).
- If no ADR covers a decision, propose a new ADR before writing code.
- `/adr-audit` checks the repo against its ADRs (read-only report).

## Agent rules (single source of truth, shared with Cursor)

@.cursor/rules/AGENTS.md
