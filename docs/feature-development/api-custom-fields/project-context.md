# Project Context: api-custom-fields

## Current system

- **Architecture / framework / technology**: pnpm monorepo. API = Hono + Zod + Drizzle ORM trên PostgreSQL (`apps/api`), web = React + TanStack Query (`apps/web`), typed Hono client (`packages/libs`). Realtime qua `publishEvent()` + WebSocket; Redis là tuỳ chọn.
- **Coding conventions**: route khai báo bằng `createRoute` + Zod schema, handler mỏng, logic trong controller (`HTTPException` cho lỗi dự kiến), `requireWorkspacePermission` cho quyền workspace, middleware trên `createRoute` đọc raw request (không dùng `c.req.valid()`). Một component/hàm một file; comment chỉ cho ràng buộc.
- **Repository structure**: `apps/api/src/project/` (route `index.ts`, `schema.ts`, `controllers/`), `apps/api/src/project-field/` (definition, value, CSV, formula, table), `tests/api-integration/`.
- **Relevant database schema**:
  - `projectTable` (id, workspaceId, name, icon, slug, position, archivedAt...).
  - `workspaceCustomFieldDefinitionTable` — definition theo workspace: type text/long_text/number/date/dropdown/multiselect/boolean/formula, required, defaultValue, options, hiddenOptions, formula.
  - `projectCustomFieldValueTable` — unique `(projectId, fieldId)`, `value` dạng string nullable.
- **Relevant existing APIs**:
  - `POST /api/project` — tạo project; body hiện chỉ có `name, workspaceId, icon, slug` (`apps/api/src/project/schema.ts`).
  - `PUT /api/project-field/project/{projectId}/value` — đặt/xoá 1 giá trị (`set-project-field-value.ts`: khoá project `FOR UPDATE`, kiểm tra field thuộc workspace, normalize, upsert).
  - `GET /api/project-field/project/{projectId}` — trả definition + value/computedValue.
  - `GET /api/project-field?workspaceId=...` — danh sách definition.
- **Authentication / Authorization**: session/API key middleware; create route dùng `workspaceAccess.fromBody()` + `requireWorkspacePermission({ project: ["create"] })` + `requireEntitlement`.
- **Current design system**: không liên quan (feature thuần API).
- **Related modules**: `project-field/project-field-defaults.ts` (`seedProjectFieldDefaults` seed default value cho project mới), `project-field/validate-project-field-value.ts` (`normalizeProjectFieldValue`), `project-field/controllers/create-project-field.ts` (`ProjectFieldPublisher`).
- **Testing infrastructure, test commands**: unit test cạnh source (`vp test run` trong `apps/api`), integration thật với Postgres: `pnpm --filter @kaneo/api test:integration` (chạy `tests/api-integration/**`, DB `*_test`, reset mỗi test). Test liên quan: `tests/api-integration/project-field-lifecycle.test.ts`.
- **Build commands**: `pnpm typecheck`, `pnpm lint`, `pnpm openapi:check:fix` (bắt buộc sau khi đổi schema route vì `apps/docs/openapi.json` được commit).

## Git

- Current branch: `feat/project-create-custom-fields-api` (tạo từ `main`)
- Base SHA: `22135332002c762c9f0d89f4198cea86aeacf199`
- Pre-existing uncommitted changes (không phải của feature này):
  - `M AGENTS.md`, `M DEV_RUNBOOK.md`
  - `?? docs/feature-development/project-create-custom-fields/` (bản đề xuất `plan.md`, chưa duyệt)
- Thay đổi tạm do agent viết trước khi vào quy trình, đang chờ user revert theo quyết định "Revert sạch":
  `apps/api/src/project-field/controllers/set-project-field-value.ts`,
  `apps/api/src/project/schema.ts`,
  `apps/api/src/project/controllers/insert-project.ts`,
  `apps/api/src/project/controllers/create-project.ts`,
  `apps/api/src/project/index.ts`,
  `tests/api-integration/project-field-lifecycle.test.ts`.

## Skills available in the environment

| Skill | Available | Notes |
|---|---|---|
| Superpowers | yes | `using-superpowers`, brainstorming, systematic-debugging... |
| Hallmark | yes | chỉ dùng khi thiết kế mới |
| Astryx (does the project use Astryx?) | no | repo không dùng |
| Modern Web Guidance | yes | không cần cho feature API |
| Ponytail | yes | đang bật, level full |
| Open Code Review (`ocr`) | yes | dùng delegation mode cho review diff |
| Plannotator | yes | gate review qua `plannotator` |
| Repo-declared workflow skills (from AGENTS.md) | tactus (workflow chính), plannotator | |

## Proposed profile

- `light`: thay đổi nhỏ, chỉ 1 module API (~4 file + 1 test), không đổi UX/UI hay schema DB. User đã xác nhận trong chat.
