# Project Context: sync-upstream-2026-11

## Current system

- **Architecture / framework / technology:** pnpm 12.18 monorepo (Node `^24.15 || >=26`,
  TS 7, `vite-plus`/`vp` thay cho vite+vitest+oxlint+fmt). API: Hono 4.13 +
  `@hono/zod-openapi` + Zod 4, better-auth 1.7, Drizzle ORM 0.45 + drizzle-kit 0.31,
  Postgres 18, ioredis (tùy chọn), AWS S3 SDK. Web: React 19, TanStack Router 1.170
  (file routes) + Query 5, Base UI + Radix, Tailwind 4, Tiptap 3, i18next, Zustand.
  Mobile: Expo 58. Packages: `@kaneo/libs`, `permissions`, `editor`, `email`, `mcp`,
  `cli`, `importers`, `planka-import`.
- **Coding conventions:** API giữ handler mỏng, logic trong
  `<domain>/controllers/<verb-noun>.ts`; route khai báo bằng `createRoute` + Zod
  schema; lỗi dự kiến dùng `HTTPException`; workspace action dùng
  `requireWorkspacePermission`. Web gọi API qua `@kaneo/libs` + `fetchers/` +
  TanStack Query hooks. Một file một trách nhiệm; i18n key tĩnh, `i18n/en-US.json`
  là nguồn. Chi tiết: `AGENTS.md` + `REPO_MAP.md`.
- **Repository structure:** `apps/api` (Hono routes, controllers, database, events,
  integrations, WebSockets), `apps/web` (React UI, fetchers, query hooks, realtime
  cache), `apps/mobile` (Expo, client riêng), `packages/` (libs, permissions, editor,
  email, mcp, cli, importers, planka-import), `apps/docs` (+ `openapi.json` committed),
  `apps/site`, `charts/kaneo`, `tests/api`, `tests/api-integration`, `tests/e2e`,
  `i18n/`, `docs/superpowers/`.
- **Relevant database schema:** `apps/api/src/database/schema.ts` (55 bảng) +
  `relations.ts`, client ở `database/index.ts`. Migration trong `apps/api/drizzle/`
  (SQL + `meta/_journal.json` + `meta/*_snapshot.json`, sinh tự động, **không sửa tay**).
  API tự chạy `migrate()` lúc khởi động (`apps/api/src/index.ts`).
- **Relevant existing APIs:** registry route nằm trong `apps/api/src/index.ts` ở
  bản hiện tại (một file ~1213 dòng). Local có thêm các route riêng của fork:
  `/config`, `/intake`, `/project-field`, `/`.
- **Authentication / Authorization:** better-auth (org/roles), middleware
  `authenticatedApiMiddleware`, `utils/require-workspace-permission.ts`,
  `role-permissions.ts`; vocabulary trong `packages/permissions`.
- **Current design system:** Base UI + Radix primitives, `components/ui/` (cva + cn),
  Tailwind 4. **Không dùng Astryx.**
- **Related modules:** plugin system upstream (`apps/api/src/plugin-host/`,
  `apps/web/src/lib/plugins`, `plugins/gantt`), Tangled integration, Telegram
  integration, intake portal của fork (`apps/api/src/intake`,
  `apps/web/src/components/intake`), custom fields (`project-field`,
  `custom-field`), dashboard overview, notifications.
- **Testing infrastructure / commands:**
  - `pnpm test` (unit) · `pnpm --filter @kaneo/api test` · `--filter @kaneo/web test`
  - một file: `pnpm --filter @kaneo/api exec vp test run --config vitest.config.ts <path>`
  - integration (Postgres thật): `pnpm test:integration`
  - e2e (Playwright + Docker): `pnpm test:e2e`
- **Build commands:** `pnpm build`; gate: `pnpm lint` (`vp check`), `pnpm typecheck`,
  `pnpm i18n:check`, `pnpm openapi:check`, `pnpm --filter @kaneo/api db:generate`.
- **Giới hạn máy (WSL, ~9.7 GB RAM):** không chạy repo-wide typecheck, full suite
  `apps/web`, build hay e2e ở local. Chỉ chạy scoped. Gate nặng đẩy lên GitHub
  Actions `ci.yml` (jobs `quality`, `unit`, `build`, `integration`, `docker-build`,
  `smoke`, `storage`, chốt bằng `ci-result`).
- **CI thực tế của fork — dùng cái này:** `.github/workflows/fork-ci.yml` (repo
  `origin`) chỉ có 2 job: `check` (lint, `i18n:check`, `openapi:check`, typecheck,
  build) và `integration` (4 shard). **Không có** `ci-result`, `smoke`,
  `docker-build`, `storage`. Trigger: push lên `main` (bỏ qua `docs/**`, `**/*.md`),
  `pull_request`, `workflow_dispatch` — nên PR run là bằng chứng đáng tin, push
  docs-only không chạy. Còn `fork-images.yml` và `uat-image.yml` chỉ build/push
  image, không phải gate.
- **Điểm cần biết riêng của task này:** drizzle migrator gate bằng
  `max(created_at)` trong `drizzle.__drizzle_migrations` rồi áp entry có
  `when > created_at` (drizzle-orm 0.45.4, `pg-core/dialect.cjs:59-70`), **không**
  xét số thứ tự file.

## Git

- **Current branch:** `sync/upstream-2026-11` (tạo từ `main`)
- **Base SHA:** `8d9eea2d4` (merge-base của `main` và `upstream/main`)
- **HEAD:** `c18d30a87` · `upstream/main`: `654267a92`
- **Remote:** `origin` = `lthoa1807/kaneo` (fork), `upstream` = `usekaneo/kaneo`
- **Pre-existing uncommitted changes (untracked, có từ trước phase đầu tiên —
  không được xoá, không nằm trong scope phase nào):**
  - `docs/superpowers/plans/2026-11-30-deploy-kaneo-vps-ubuntu.md`
  - `docs/superpowers/plans/2026-11-30-update-kaneo-vps-existing.md`
  - `docs/superpowers/specs/2026-11-30-upstream-sync-design.md`
  - `skills/kaneo-deploy/`

## Skills available in the environment

| Skill | Available | Notes |
|---|---|---|
| Superpowers | ✅ | `brainstorming`, `writing-plans`, `executing-plans`, `test-driven-development`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`, `systematic-debugging`, `using-git-worktrees`, `finishing-a-development-branch` |
| Hallmark | ✅ | không dùng — không có UI mới trong feature này |
| Astryx | ❌ | repo dùng Base UI + Radix, không có `@astryxdesign/*` |
| Modern Web Guidance | ✅ | dự phòng; chưa cần |
| Ponytail | ✅ | đang bật, level `full` |
| Open Code Review (`ocr`) | ⚠️ | `ocr` v1.14.4 có, nhưng git 2.34.1 < 2.41 → chỉ dùng được delegate mode (`ocr delegate preview|rule`) |
| Plannotator | ✅ | MCP tools + CLI, dùng cho gate G1/G3/G4 |
| Repo-declared workflow skills (từ `AGENTS.md`) | — | mục "Workflow skills" trong `AGENTS.md` để trống; chỉ yêu cầu dùng `tactus` cho feature request |

## Proposed profile

- **`standard`**
- Lý do: thay đổi đụng schema DB và contract API, và có DB production (VPS) đang
  chạy → cần S1 requirements với gate G1 và S6 final acceptance. Không có thiết
  kế UX/UI mới (gantt chuyển sang plugin của upstream, giữ nguyên URL `/gantt`
  và preference đã lưu) → không cần S2. Không dùng `light` vì `light` chỉ có G3,
  thiếu G1/G4 trong khi đây là thay đổi migration trên DB thật.
