---
paths:
  - "src/packages/**"
  - "src/components/**"
---

# `src/packages/` — feature UI

Read: [002](../../.cursor/architecture/002-component-composition.md), [003 – Styling](../../.cursor/architecture/003-styling-rules.md), [005](../../.cursor/architecture/005-file-organization.md), [006](../../.cursor/architecture/006-constants-utilities.md), [012](../../.cursor/architecture/012-package-form-inputs.md), [013 – Scheduler dashboard UI](../../.cursor/architecture/013-scheduler-dashboard-ui.md), [016](../../.cursor/architecture/016-interactive-cursor-affordance.md), [033](../../.cursor/architecture/033-detail-page-layout-chrome.md), [035](../../.cursor/architecture/035-list-table-filter-bars.md).

- Package entry `index.tsx` with `export const FeatureName`. No root `index.ts` barrel, no `ui/` or `actions/` folders.
- Tables: `{collection}/index.tsx` + `row/index.tsx`. Page actions: `header/buttons/{action}/`. Form fields: `{form}/inputs/{field}/`. Filters: `filters/inputs/{field}/`.
- Modals take **zero props** (open state from builder, data from `current*`).
- Styles object + template literals; no inline `style={{}}`, no CSS modules. `cursor-pointer` on every clickable.
- `useAppSelector((s) => s.slice)` whole slice only; derive with `useMemo`. Dispatch thunks directly.
- Feature-specific formatters live in the package, not `src/utils/{entity}/`. kebab-case files, `type` not `interface`.
