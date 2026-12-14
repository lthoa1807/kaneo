# Project Context: field-display-label

## Current system

- **Architecture / framework / technology**: pnpm monorepo. `apps/api` = Hono + Drizzle + PostgreSQL (owns domain behavior and authorization); `apps/web` = React + Vite + TanStack Query, calling the API through the typed client in `packages/libs`. `apps/mobile` = Expo with its own HTTP client. `apps/docs` holds the committed `openapi.json`.
- **Coding conventions**: one responsibility per file (AGENTS.md), thin route handlers with controllers, `createRoute` + Zod schemas, `HTTPException` for expected failures, `requireWorkspacePermission` for workspace actions, fetchers in `apps/web/src/fetchers/`, UI copy in static i18n keys with `i18n/en-US.json` as source.
- **Repository structure**: `apps/api/src/project-field/` (routes, schemas, controllers, definition rules, revision, CSV/table), `apps/web/src/components/settings/project-fields/` (workspace field settings page + dialog), `apps/web/src/components/project/custom-fields/` and `apps/web/src/components/task/custom-fields/` (field rendering in task views), `apps/web/src/components/project-table/` (workspace projects table with field columns).
- **Relevant database schema**: `workspace_custom_field_definition` (`apps/api/src/database/schema.ts:1833`) — `id, workspaceId, name, description, type, required, defaultValue, options, hiddenOptions, formula, position, createdAt, updatedAt`, unique index `(workspaceId, name)`. Values live in `project_custom_field_value` keyed by `fieldId`, so values survive a change to `name`/`label`.
- **Relevant existing APIs**: `GET /api/project-field/workspace/{workspaceId}` (array, `ETag`/`304` revision = `<workspaceId>:<maxUpdatedAtMs>-<count>`), `POST /api/project-field/`, `PATCH /api/project-field/{id}`, `DELETE /api/project-field/{id}`, `POST /api/project-field/reorder/{workspaceId}`, project table + CSV export routes. `createProjectFieldBody` requires `name`; `updateProjectFieldBody` has every property optional; `description` normalization is trim → empty becomes `null`, max 500 chars.
- **Authentication / Authorization**: list = `workspace:read`; create/update/reorder/delete = `workspace:manage_settings`; all routes scoped by workspace. No change planned.
- **Current design system**: Tailwind + project UI primitives (`SettingsRow`, `PropertyRow`, `Badge`, `Button`), lucide icons. Field name is rendered verbatim everywhere; task properties rail label is fixed `w-21` with `truncate` and no tooltip.
- **Related modules**: workspace field settings (`settings/project-fields`), task custom field rows/chips, project table columns + filters + CSV export, formula editor and dependent-field display, mobile/MCP consumers of the field list.
- **Testing infrastructure, test commands**: Vitest in both apps; focused API tests. `pnpm --filter @kaneo/api test <path>`, `pnpm --filter @kaneo/web test <path>`, `pnpm typecheck` (package-scoped), `pnpm openapi:check:fix`, `pnpm i18n:check`.
- **Build commands**: `pnpm build` (Vite+); heavy gates run on GitHub Actions (`Fork CI`), not locally (WSL ~9.7 GB).

## Git

- Current branch: `main`
- Base SHA: `b363478ac` (== `origin/main`)
- Pre-existing uncommitted changes (list files): none (`git status --porcelain` empty)

## Skills available in the environment

| Skill | Available | Notes |
|---|---|---|
| Superpowers | Yes | brainstorming / systematic-debugging / verification |
| Hallmark | Yes | not needed (no new page/design) |
| Astryx (does the project use Astryx?) | No | repo uses its own Tailwind primitives |
| Modern Web Guidance | Yes | React/CSS changes are small; consult for the dialog/key-preview UX if needed |
| Ponytail | Yes | active, level full |
| Open Code Review (`ocr`) | Yes | `ocr` CLI available |
| Plannotator | Yes | remote mode, reports a localhost URL |
| Repo-declared workflow skills (from AGENTS.md) | Yes | `tactus` (this workflow) |

## Proposed profile

- `standard`
- Reason: additive nullable column + API schema fields + one dialog input + display fallback across existing render sites. No new page, no navigation, no visual redesign, so S2 UX/UI is unnecessary. The user confirmed `standard`.
