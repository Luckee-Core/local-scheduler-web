# Next.js Template — Agent Rules

BEFORE implementing ANY feature, you MUST:
1. Read `.cursor/architecture/README.md`.
2. Read the relevant ADRs (**001–013**, **015–016**, **032–033**, **035–036**).
3. Follow documented patterns EXACTLY; if no pattern exists, add an ADR first.

## Redux — zero selector functions

- **No** `createSelector`, Reselect, `src/store/selectors/`, or `**/selectors.ts`.
- **`useAppSelector` only** as `(state) => state.<sliceKey>` — one whole top-level slice per call, **no** transforms inside the callback.
- **Derive** with `useMemo` in components (`Object.values`, `[id]` lookup, filters, joins).
- **No** view-models or joined row types stored in Redux.

## Routing — static detail pages

- **Never** `src/app/{entity}/[id]/page.tsx` or `[orderId]` dynamic segments.
- **Use** `src/app/{entity}-detail-page/page.tsx` (e.g. `/order-detail-page`).
- Detail screen reads **`current*`** from Redux; open via thunk + `router.push(DETAIL_PAGE_PATH)`.
- **No** `useParams` / `useSearchParams` for entity id on detail pages.

## Utils — generic only

- `src/utils/{capability}/` — `date/`, `string/`, `number/` (formatters, parsers, clamps).
- **Not** `src/utils/{table}/` — no `utils/orders/format-order-status.ts`.
- Table/screen-specific formatters live in **`src/packages/{feature}/`**.

## Non-negotiable rules

### Redux
1. Flat layers: `dumps/`, `current/`, `builders/`, `config/` per [001](./architecture/001-redux-patterns.md).
2. Manual thunks only (`AppThunk<Promise<200 | 400 | 500>>`); no `createAsyncThunk`.
3. Async side effects in thunks only, not components.

### Components
1. Thin `src/app/**/page.tsx`; feature UI in `src/packages/<feature>/`.
2. Shared UI in `src/components/`.
3. Call thunks directly — no custom hooks that only wrap thunks.
4. `export const` components; `type` not `interface`.

### Styling
1. Styles object pattern per [003](./architecture/003-styling-rules.md).
2. No inline `style={{}}` or per-component CSS modules.
3. Shared panel/table tokens: `detailPageStyles`, `listTableStyles`, `listFilterBarStyles` in `src/components/` per [033](./architecture/033-detail-page-layout-chrome.md) and [035](./architecture/035-list-table-filter-bars.md).
4. `cursor-pointer` on interactive controls per [016](./architecture/016-interactive-cursor-affordance.md).

### API
1. Browser calls go through `src/api/_shared/request-api.ts` + `src/config/api.ts` straight to the local scheduler API (`http://127.0.0.1:3022`); no `src/app/api` proxy in this app per [036](./architecture/036-direct-local-api.md).
2. `src/api/**` called from thunks only; typed DTOs; no secrets in `NEXT_PUBLIC_*`.

### Files
1. kebab-case, one export per file, barrel `index.ts` per folder per [005](./architecture/005-file-organization.md).

## Quick reference

- [001 – Redux patterns](./architecture/001-redux-patterns.md)
- [002 – Component composition](./architecture/002-component-composition.md)
- [006 – Constants & utilities](./architecture/006-constants-utilities.md)
- [008 – Detail page routing](./architecture/008-detail-page-routing.md)
- [007 – Starter layout](./architecture/007-starter-template-layout.md)
- [010 – Public Express reads](./architecture/010-public-blog-express-fetch.md)
- [016 – Interactive cursor affordance](./architecture/016-interactive-cursor-affordance.md)
- [032 – App layout header and breadcrumbs](./architecture/032-app-layout-header-and-breadcrumbs.md)
- [033 – Detail page layout chrome](./architecture/033-detail-page-layout-chrome.md)
- [035 – List table filter bars](./architecture/035-list-table-filter-bars.md)
- [036 – Direct local API](./architecture/036-direct-local-api.md)
