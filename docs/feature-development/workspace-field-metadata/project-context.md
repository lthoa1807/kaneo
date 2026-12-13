# Project Context: workspace-field-metadata

## Current system
- Architecture / framework / technology: pnpm 12 monorepo. API = Hono 4.13 + `@hono/zod-openapi` + Zod 4 + Drizzle ORM 0.45 (PostgreSQL). Web = React 19, TanStack Router + Query, Base UI/Radix, Tailwind 4, i18next. Typed client in `packages/libs`.
- Coding conventions: one component per file, pure helpers next to their tests. API handlers stay thin (`createRoute` + Zod schemas) and call controllers that use `HTTPException` for expected failures. Workspace authorization via `requireWorkspacePermission` + `workspaceAccess` middleware. UI copy only through i18n keys (`i18n/en-US.json` is the source).
- Repository structure: `apps/api/src/<domain>/index.ts` routes, `<domain>/controllers/`, `<domain>/schema.ts` request schemas, `<domain>/response.ts` response schemas; `apps/web/src/components/settings/project-fields/`, `apps/web/src/fetchers/project-field/`, `apps/web/src/hooks/mutations/project-field/`; `tests/api-integration/`; `apps/docs/openapi.json` committed.
- Relevant database schema: `workspaceCustomFieldDefinitionTable` (`workspace_custom_field_definition`) in `apps/api/src/database/schema.ts` — id, workspaceId, name, type, required, defaultValue, options (jsonb), hiddenOptions (jsonb), formula (jsonb), position, createdAt, updatedAt. Task-level `customFieldDefinitionTable` (`custom_field_definition`) is separate and out of scope (D1).
- Relevant existing APIs: `GET /project-field/workspace/{workspaceId}` (list, `workspace:read`), `POST /project-field/` (create, `workspace:manage_settings`), `PATCH /project-field/{id}` (update), plus project-field table/export/value routes. List response is a plain array of `ProjectFieldDefinition` (`apps/api/src/project-field/response.ts`), mapped by `toProjectFieldDefinition` (`apps/api/src/project-field/to-project-field-definition.ts`).
- Authentication / Authorization: better-auth session + workspace membership/roles; GET list uses `workspaceAccess.fromParam` + `requireWorkspacePermission({ workspace: ["read"] })`; writes use `manage_settings`. API keys/MCP exist elsewhere but are not changed by this feature.
- Current design system: existing settings UI (`apps/web/src/components/settings/project-fields/project-field-dialog.tsx`, `project-field-row.tsx`, `project-fields-page.tsx`) built from `@/components/ui/*` (Input, Textarea, Label, Dialog, Button). New copy goes under the existing `settings:workspaceProjectFields.*` i18n namespace.
- Related modules: `apps/api/src/project-field/definition-rules.ts` (normalize/validate/resolve update), `apps/api/src/project-field/types.ts`, `apps/web/src/components/project-fields/types.ts` (web-side mirror of the definition type), `apps/web/src/components/settings/project-fields/project-field-form.ts` (+ `.test.ts`), fetchers and mutation hooks.
- Testing infrastructure, test commands: unit tests `pnpm test` (scoped: `pnpm --filter @kaneo/api test`); integration tests against real PostgreSQL `pnpm test:integration`, one file: `pnpm --filter @kaneo/api exec vp run test:integration:run -- tests/api-integration/<file>.test.ts`; scoped single file: `pnpm --filter @kaneo/api exec vp test run --config vitest.config.ts <path>`.
- Build commands: `pnpm build`; scoped typecheck `pnpm --filter @kaneo/api typecheck` / `--filter @kaneo/web typecheck`; lint `pnpm lint` (scoped with `pnpm --filter <pkg> exec vp check <path>`); OpenAPI `pnpm openapi:check` / `:fix`; i18n `pnpm i18n:check` / `:fix`. Docs-only commits are skipped by CI; full gates run on GitHub Actions (`fork-ci.yml`) via draft PR, not on this 9.7 GB WSL box.

## Git
- Current branch: `feat/workspace-field-metadata`
- Base SHA: `d3c7e12f836c2d93c0f04f2ccafd79d1d83b6c6a` (main == origin/main at feature start)
- Pre-existing uncommitted changes (list files): none (working tree clean; only the new `docs/feature-development/workspace-field-metadata/` directory created by `wf init`)

## Skills available in the environment
| Skill | Available | Notes |
|---|---|---|
| Superpowers | yes | brainstorming, systematic-debugging, executing-plans, verification-before-completion |
| Hallmark | yes | not needed: this feature extends existing UI |
| Astryx (does the project use Astryx?) | no | project does not use Astryx |
| Modern Web Guidance | yes | use for the Textarea/helper-text UI work |
| Ponytail | yes | active, level `full` |
| Open Code Review (`ocr`) | yes | `ocr delegate preview` / `ocr delegate rule` before phase review |
| Plannotator | yes | gate sheets and doc review |
| Repo-declared workflow skills (from AGENTS.md) | yes | tactus rules in `AGENTS.md`; `DEV_RUNBOOK.md` for dev app; `docs/feature-development/guest-request-tracking/review/e2e-runbook.md` for dev accounts |

## Proposed profile
- `light` / `standard` / `full`: `standard` (confirmed by the user)
- Reason: database column + API contract change + OpenAPI + a small settings UI change and tests; no new UX flow or major visual design, so S2 UX/UI is not needed. Stages: S0, S1, S3, S4, S5, S6.
