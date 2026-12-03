---
name: adr-audit
description: Audit local-scheduler-web for compliance with its .cursor/architecture ADRs and AGENTS.md rules. Read-only; produces a findings report with file:line citations. Use when asked to audit, check conventions, or verify ADR compliance.
---

# ADR audit — local-scheduler-web

Read-only. Never edit code or ADRs while auditing; the working tree (including uncommitted changes) is in scope.

## Steps

1. Read `.cursor/architecture/README.md` and `.cursor/rules/AGENTS.md`. ADRs 012, 013 and 036 are product-specific.
2. Baseline: `git status --porcelain | wc -l` (if git), then `npm run build` and `npm run lint`. Record failures as `build` findings.
3. For every ADR, run its probes (grep/find/ls), then **open every hit** to confirm it before reporting.
4. Check the README and `.env.example` against the code (env vars actually read, ports, routes).
5. Write the report to chat (do not add files to the repo unless asked).

## Core checks (template ADRs)

- **001** no selectors / `createSelector`; `useAppSelector((s) => s.slice)` only; manual thunks; save thunks take no args.
- **002/005** thin `page.tsx` importing one package entry; package entry `index.tsx` + `export const`; no `ui/` or `actions/` folders; kebab-case files.
- **003** styles object; no inline `style={{}}` except ADR-listed exceptions.
- **004** `fetch` only in `src/api/**`; components never import `src/api`.
- **006** no `src/utils/{entity}/`.
- **008** no `[id]` routes; no `useParams`/`useSearchParams` for ids.
- **011** entity types only in `src/model/{entity}/index.ts`.
- **012** zero-prop modals; `inputs/{field}/`; tables `{collection}/row/`.
- **013** scheduler dashboard composition under `src/packages/ptasks/`.
- **016** `cursor-pointer` on clickables. **033/035** shared `detailPageStyles` / `listTableStyles` / `listFilterBarStyles`.
- **036** browser calls go only through `src/api/_shared/request-api.ts` with `API_BASE_URL` from `src/config/api.ts`; base URL is loopback; no `src/app/api/` proxy expected (documented exception).
- No secrets in `NEXT_PUBLIC_*`; `type` not `interface`.

## Report format

```markdown
# ADR audit — <repo> — YYYY-MM-DD
## Summary (counts by severity, build/lint status)
| ADR | file:line | severity | finding | suggested fix |
## ADR is wrong, not the code (proposed amendments)
## Fix plan (PR-sized batches: build → violations → drift → docs)
```

Severity: **violation** (breaks MUST/NEVER) · **drift** (legacy allowed to migrate incrementally) · **doc-only** · **build**.
