# REPO_MAP — Kaneo

Self-hosted project manager. Hono API owns domain logic + authz; React app is a typed client. Read this before exploring.
Canonical rules: `AGENTS.md`. Operational setup: `DEV_RUNBOOK.md`, `ENVIRONMENT_SETUP.md`.

## 1. Stack & Commands

**Stack** (pnpm 12.18 monorepo, Node `^24.15 || >=26`, TS 7, `vite-plus`/`vp` replaces vite+vitest+oxlint+fmt)

| Area | Tech |
|---|---|
| API | Hono 4.13, `@hono/zod-openapi`, Zod 4, `@hono/node-server` + `@hono/node-ws`, better-auth 1.7 (org/roles), Drizzle ORM 0.45 + drizzle-kit 0.31, `pg`, ioredis (optional), AWS S3 SDK, Sentry |
| Web | React 19, TanStack Router 1.170 (file routes) + Query 5, better-auth client, Base UI + Radix primitives, Tailwind 4, Tiptap 3, i18next, Zustand + nanostores, react-use-websocket |
| Mobile | Expo 58 / expo-router, own HTTP client |
| Packages | `@kaneo/libs` (typed Hono client), `@kaneo/permissions` (role statements), `@kaneo/editor`, `@kaneo/email`, `@kaneo/mcp`, `@kaneo/cli`, `@kaneo/importers`, `@kaneo/planka-import` |

**Commands** (run at repo root unless noted)

| Task | Command |
|---|---|
| dev (API 1337 + web 5173) | `pnpm dev` |
| dev single app | `pnpm --filter @kaneo/api dev` · `pnpm --filter @kaneo/web dev` |
| build | `pnpm build` (`pnpm build:dependencies` for packages only) |
| lint/format check (all) | `pnpm lint` (`vp check`), safe fixes: `pnpm exec vp check --fix`, `pnpm format` |
| lint scoped | `pnpm --filter @kaneo/web exec vp check src/components/board` |
| typecheck | `pnpm typecheck`; scoped: `pnpm --filter @kaneo/api typecheck` · `--filter @kaneo/web typecheck` |
| unit tests | `pnpm test`; scoped: `pnpm --filter @kaneo/api test` · `--filter @kaneo/web test` |
| single test file | `pnpm --filter @kaneo/api exec vp test run --config vitest.config.ts src/task/resolve-import-task-status.test.ts` (same with `--config vitest.config.ts` for web) |
| integration tests (real PG) | `pnpm test:integration` · one file: `pnpm --filter @kaneo/api exec vp run test:integration:run -- <path>` |
| e2e (Playwright, Docker) | `pnpm test:e2e` |
| db generate / migrate / studio | `pnpm --filter @kaneo/api db:generate` · `db:migrate` · `db:studio` |
| i18n keys | `pnpm i18n:check` / `pnpm i18n:check:fix` |
| OpenAPI spec | `pnpm openapi:check` / `pnpm openapi:check:fix` (writes `apps/docs/openapi.json`) |

API also auto-migrates on startup (`apps/api/src/index.ts` → `migrate()` on `apps/api/drizzle/`).

**Local resource rule:** this WSL box has ~9.7 GB RAM. Do not run repo-wide `pnpm typecheck`, full `apps/web` suites, or builds casually — scope first; heavy gates go to GitHub Actions `ci.yml` (jobs: `quality`, `unit`, `build`, `integration`, `storage`). See `docs/superpowers/notes/session-learnings.md`.

## 2. Directory & File Routing Map

```
apps/
  api/src/            Hono API: <domain>/index.ts routes + <domain>/controllers/
  api/drizzle/        SQL migrations + meta (generated, never hand-edit)
  web/src/            React app: routes/ components/ fetchers/ hooks/ lib/ store/
  mobile/src/         Expo app (own client; see apps/mobile/AGENTS.md)
  docs/               product + API docs, committed openapi.json
  site/               marketing site (Next-style app/)
packages/             libs, permissions, editor, email, mcp, cli, importers, planka-import, typescript-config
tests/                api/, api-integration/, e2e/ (Playwright + compose.yml)
charts/kaneo/         Helm chart · deploy/ · sentry/ · scripts/ (ci, i18n, openapi, release, security)
i18n/                 translation JSON (en-US.json = source of truth) + schema.json
docs/superpowers/     plans, specs, reports, notes
```

**Feature → path**

| Concept | Path |
|---|---|
| HTTP route + OpenAPI contract | `apps/api/src/<domain>/index.ts` (`createRoute`, mounted in `apps/api/src/index.ts`) |
| Handler / domain logic | `apps/api/src/<domain>/controllers/<verb-noun>.ts` (default-export fn) |
| Request/response Zod schemas | `apps/api/src/<domain>/schema.ts`, `response.ts` |
| DB schema (55 tables) | `apps/api/src/database/schema.ts`, relations in `relations.ts`, client in `database/index.ts` |
| Auth / sessions / API keys | `apps/api/src/auth.ts`, `auth-openapi.ts`, `utils/authenticate-api-request.ts`, `utils/api-key-*` |
| Permissions (server) | `apps/api/src/utils/require-workspace-permission.ts`, `role-permissions.ts`, `utils/workspace-access-middleware.ts`; vocabulary in `packages/permissions/src/` |
| Events / WebSockets | `apps/api/src/events/index.ts`, `apps/api/src/ws/` (broadcast adapters, redis optional) |
| Background jobs | `apps/api/src/scheduler/`, `admin/webhooks/`, `task/recurrence/`, `integration-sync/` |
| Integrations (GitHub/GitLab/Gitea/Slack/Discord/Telegram/Mattermost/webhooks) | `apps/api/src/<x>-integration/`, plugins in `apps/api/src/plugins/` |
| Billing | `apps/api/src/billing/` (+ `require-entitlement-middleware.ts`), web `components/billing/` |
| Errors + API error body | `apps/api/src/errors/` (`api-error.ts`, `error-code.ts`, `http-exception-response.ts`) |
| Web page/route | `apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/...` (`routeTree.gen.ts` is generated) |
| HTTP call to API | `apps/web/src/fetchers/<domain>/*.ts` via `client` from `@kaneo/libs` |
| Query/mutation hooks | `apps/web/src/hooks/queries/<domain>/`, `apps/web/src/hooks/mutations/<domain>/` |
| Shared UI primitives | `apps/web/src/components/ui/` (Base UI based, `cva` + `cn`) |
| Feature UI | `apps/web/src/components/<feature>/` (one component per file) |
| Client state | `apps/web/src/store/` (Zustand), provider caches in `components/providers/` |
| Web API client / base URL | `packages/libs/src/hono.ts`, `api-url.ts` |
| Client i18n | `i18n/en-US.json` + `apps/web/src/lib/i18n/` (`useTranslation("ns")`) |
| Shared editor (web+mobile) | `packages/editor/src/` |
| E2E/CI helpers | `tests/e2e/`, `scripts/ci/` |

## 3. Core Architecture & Data Flow

**Entry points**
- API: `apps/api/src/index.ts` — builds `app`, mounts `/api`, `auth`, webhooks, MCP (`/`), public routes; exports `AppType` and `startServer()`/`createApp`; `instrument.ts` for Sentry.
- Web: `apps/web/src/main.tsx` → `apps/web/src/tanstack/router.tsx` + `routeTree.gen.ts`; `apps/web/src/query-client/index.ts` for Query defaults/error capture.
- MCP/CLI: `packages/mcp/src/server.ts`, `packages/cli/src/bin.ts`.

**End-to-end trace (read/write example)**
1. Web route (`routes/.../board.tsx`) → hook `hooks/queries/task/use-get-tasks.ts`.
2. Fetcher `fetchers/task/get-tasks.ts` calls `client.task.tasks[":projectId"].$get()` — `client` is `hc<AppType>` from `@kaneo/libs` (typed against API routes; contract breaks surface as TS errors in web).
3. API `apps/api/src/task/index.ts` `createRoute({ middleware: [workspaceAccess, requireWorkspacePermission], request, responses })` → controller `controllers/get-tasks.ts`.
4. Auth+authz middleware resolves session/API key and workspace role; controller queries Drizzle `db` with `schema.*`.
5. Mutation controllers call `publishEvent(type, data)` → `ws/index.ts` subscribers filter by project/workspace access → WebSocket → `hooks/use-project-websocket.ts` patches the TanStack Query cache.
6. Response shape validated by the route's Zod schema; errors via `HTTPException`/`ApiError` → `httpExceptionResponse` → `{ error: { message, code } }`.

**Key abstractions — reuse, don't reinvent**
- `apiRouter()`, `createRoute`, `jsonResponse()`, `errorResponse()`, `z` from `apps/api/src/openapi.ts`; pagination helper `pagingNumber`.
- `workspaceAccess.fromQuery()/fromParam()` + `requireWorkspacePermission({...})` (`utils/`), `hasWorkspacePermission` for conditional logic.
- `db` + `schema` from `apps/api/src/database`; `publishEvent` from `events`.
- `db/schema.ts` tables; IDs via `createId()` (cuid2); UTC timestamps only (`utcNow`).
- Web: `HttpError` (`lib/http-error.ts`), `cn` (`lib/cn.ts`), `useWorkspacePermission` (`hooks/use-workspace-permission.ts`), `lib/permissions.ts` re-exports role statements, `store/` selectors, `invalidate-*` helpers in `lib/`.
- Server tests: Vitest, Node env; integration tests hit a real PostgreSQL through `tests/api-integration/setup.ts`.

## 4. Conventions & Strict Rules

**Naming / structure**
- kebab-case filenames everywhere; exported symbols camelCase/PascalCase. Default export for controllers.
- One responsibility per file; components one-per-file; pure helpers + their `.test.ts` beside them. Split into a folder when a file gains a second concern.
- Feature-foldered, not layered: `<domain>/{index.ts,controllers/,schema.ts,response.ts}` on API; `<feature>/` on web.
- Tests: co-located `*.test.ts(x)` next to source; cross-cutting API tests in `tests/api/`, DB-level in `tests/api-integration/`.
- Import alias `@/` = `apps/web/src`.

**Validation / errors**
- Zod at every HTTP boundary (`request.query/params/body` in `createRoute`). 4xx declared in `responses` with `errorResponse("...")`.
- `createRoute({ middleware })` registers middleware **before** validators → middleware must read `c.req.raw`/query, never `c.req.valid()`.
- Expected failures: `throw new HTTPException(status, { message })` or `ApiError`; codes from `errors/error-code.ts`. Never return ad-hoc error JSON.
- Web: throw `HttpError(status, message)` in fetchers; UI messages are i18n keys, not English literals.

**Do not**
- Do not edit generated files: `apps/web/src/routeTree.gen.ts`, `apps/docs/openapi.json`, `apps/api/drizzle/**`. Regenerate (`pnpm openapi:check:fix`, drizzle-kit) instead.
- Do not add dependencies casually — versions are pinned by the pnpm `catalog`/`overrides`; prefer existing packages.
- Do not authorize by hiding UI; every workspace action needs a server-side `requireWorkspacePermission`.
- Do not import the API package into web code; only `@kaneo/libs` client + types.
- Do not query the DB from route definitions; behavior lives in `controllers/`.
- Do not leak workspace data through events/WebSocket payloads — access filtering happens in `apps/api/src/ws/`.
- Do not hardcode user-facing strings: add keys to `i18n/en-US.json`, then `pnpm i18n:check:fix`.
- Route/schema change ⇒ OpenAPI + docs regenerate; client contract changes ⇒ web typecheck.
- Do not commit/push/PR unless asked (releases run from `main`).

## 5. Hotspots & Fragile Areas

| File | Warning |
|---|---|
| `apps/api/src/index.ts` | ~1200 lines: app assembly, auth, webhooks, migrations, shutdown. Edit surgically; route order matters. |
| `apps/api/src/database/schema.ts` | 55 tables + indexes/relations. Any change needs a generated migration that is safe for existing installs. |
| `apps/api/src/utils/require-workspace-permission.ts`, `role-permissions.ts`, `packages/permissions/src` | Sole authz path; a mistake leaks other workspaces. Cover with integration tests. |
| `apps/api/src/events/index.ts` + `apps/api/src/ws/*` | Realtime fan-out, Redis-optional; wrong filtering leaks tasks or breaks live boards. |
| `apps/api/src/task/controllers/*` | Multi-table side effects: task numbering, positions, custom fields, recurrence, assets, activity. High coupling. |
| `apps/api/src/database/index.ts`, `pool-config.ts`, `prepare-database-startup.ts` | Pool/startup + retry logic; changes affect every deployment. |
| `packages/libs/src/hono.ts` | The API↔web contract (typed `hc<AppType>`, window id header, credentials). |
| `apps/web/src/query-client/index.ts` | Global retry/error/Sentry behavior for every query. |
| `apps/web/src/hooks/use-project-websocket*.ts` | Cache reconciliation, resume, access revocation — tests here are the safety net. |
| `i18n/en-US.json` | Source of truth for all UI copy and schema; edits ripple to 20 locales. |
| `pnpm-workspace.yaml` overrides / `patches/` | Security pins; do not loosen without reason. |
