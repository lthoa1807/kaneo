# Project Context: project-archive-settings

## Current system
- Architecture / framework / technology: pnpm monorepo. `apps/api` = Hono + Drizzle ORM + PostgreSQL, Zod + OpenAPI via `createRoute`. `apps/web` = React + TanStack Router/Query + i18next + Tailwind. `packages/libs` = typed Hono client (`@kaneo/libs`). i18n JSON files live at `i18n/*.json`.
- Coding conventions: one component/file, helpers in their own module, fetchers thin (`client...$put` + `HttpError.fromResponse`), TanStack mutation hooks per action, user-facing copy only through i18n keys (`en-US.json` is the reference), API authorization via `requireWorkspacePermission`.
- Repository structure: API surface in `apps/api/src/<domain>/index.ts` + `controllers/`; web fetchers in `apps/web/src/fetchers/<domain>/`, query/mutation hooks in `apps/web/src/hooks/{queries,mutations}/<domain>/`, settings UI in `apps/web/src/components/settings/`.
- Relevant database schema: `projectTable.archivedAt` / `archivedBy` already exist (`apps/api/src/database/schema.ts`); no migration needed.
- Relevant existing APIs: `PUT /api/project/{id}/archive` and `PUT /api/project/{id}/unarchive` (`apps/api/src/project/index.ts` lines ~248+, controllers `archive-project.ts` / `unarchive-project.ts`). Both require `project: ["update"]`, response is `projectSchema` including `workspaceId` and `archivedAt`.
- Authentication / Authorization: workspace capabilities from `useWorkspacePermission()` — `canUpdateProjects()` covers `project:update`, `canDeleteProjects()` covers `project:delete`. Web UI hiding is not authorization; API enforces.
- Current design system: settings primitives `SettingsPage` / `SettingsSection` / `SettingsCard tone="danger"` / `SettingsRow stack`, confirmation via `ConfirmDialog` (AlertDialog wrapper, `destructive` default true, `pending`/`pendingLabel`).
- Related modules: `apps/web/src/components/settings/project-general/project-danger-zone.tsx` (Delete only today), `project-general-page.tsx` (renders danger zone only when `canDelete`), `fetchers/project/delete-project.ts` + `hooks/mutations/project/use-delete-project.ts` (pattern to copy), `project-danger-zone.test.tsx` (existing test mocking delete mutation, router, query client, toast).
- Testing infrastructure, test commands: web unit tests are Vitest via `vite-plus`. On this WSL box `pnpm --filter @kaneo/web test` fails at dependency build (`tsc execve EBUSY`); run `pnpm --filter @kaneo/web exec vp test run --config vitest.config.ts <paths>` instead. CI (Fork CI) runs the package script.
- Build commands: `pnpm --filter @kaneo/web build`, `pnpm typecheck`, `pnpm i18n:check` (Fork CI gate; compares every locale against `en-US.json` and **fails on missing keys**, so new keys need all 21 locale files or `pnpm i18n:check:fix`), `pnpm openapi:check` (routes unchanged, so unaffected).

## Git
- Current branch: `main`
- Base SHA: `b97e46b861d20930f93c7dc759c35ec9c81e84af`
- Pre-existing uncommitted changes (list files): none (`git status` clean; `main` = `origin/main`, 0 ahead / 0 behind).

## Skills available in the environment
| Skill | Available | Notes |
|---|---|---|
| Superpowers | yes | brainstorming, systematic-debugging, verification-before-completion |
| Hallmark | yes | not needed (existing UI, not a new page design) |
| Astryx (does the project use Astryx?) | no | project does not use Astryx |
| Modern Web Guidance | yes | use for the confirm dialog / accessible button work if needed |
| Ponytail | yes | active (full) — smallest complete change |
| Open Code Review (`ocr`) | yes | `ocr delegate` mode for the phase diff |
| Plannotator | yes | annotate plan at G3, review diff at P1 |
| Repo-declared workflow skills (from AGENTS.md) | tactus | mandates one-phase-at-a-time + human gates |

## Proposed profile
- `light`: 3 commits' worth of work behind a fully specified issue body (#30) with 5 written acceptance criteria — S1 requirement spec would only restate the issue. Web-only first pass (~6 files + i18n), no schema, no API change. User confirmed `light` on 2026-12-09.
