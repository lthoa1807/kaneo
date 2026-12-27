# P3 brief - API surface + tests + OpenAPI

### Objective
Áp toàn bộ thay đổi `apps/api` của upstream, resolve 2 conflict API
(`create-task.ts`, `tests/.../database.ts`), đồng bộ `tests/**`, regenerate OpenAPI.

### Scope
`apps/api/**`, `tests/**`, `apps/docs/openapi.json`

### Dependencies
P2.

### Tasks
- [ ] Áp thay đổi upstream cho `apps/api/src/**` (trừ `database/**` không đổi).
- [ ] `task/controllers/create-task.ts`: nhận `parentTaskId` + `creationId` +
      transaction subtask của upstream, đồng thời giữ `intakeRequestId` + hook
      `withinTransaction` của fork; ghi đúng một activity `created`.
- [ ] `ws/index.ts`: giữ batch authorization + broadcast `project-field`/`intake` của
      fork, nhận thay đổi realtime upstream.
- [ ] `tests/api-integration/helpers/database.ts`: giữ `retryOnDeadlock` của fork,
      nhận reset DELETE + LOCK của upstream.
- [ ] `tests/**`: áp thay đổi upstream (subtask, task, integration).
- [ ] Mở rộng test có sẵn: `tests/api-integration/intake-tasks.test.ts` thêm case
      task có `parentTaskId` + `intakeRequestId` (đúng 1 activity `created` +
      `intake_activity`), không tạo file mới.
- [ ] `pnpm openapi:check:fix`, commit `apps/docs/openapi.json`.

### Expected Files
`apps/api/**`, `tests/**`, `apps/docs/openapi.json`

### Acceptance Criteria
AC-04, AC-05, AC-10, AC-11 (drizzle không đổi), AC-03

### Test Requirements
- `pnpm --filter @kaneo/api test` (unit).
- Integration: `intake-tasks.test.ts` + 4 shard trên CI (bao gồm helper reset mới
  chứng minh AC-08); local chạy nếu có Postgres và RAM đủ.
- `pnpm openapi:check` pass.
- `grep -rn '<<<<<<<\|>>>>>>>' apps/api tests` rỗng.
- `git diff --quiet 227bb5a7e..HEAD -- apps/api/drizzle` → rỗng.

### Risk Assessment
- `create-task.ts`: thứ tự activity/subtask hook sai → mất activity hoặc ghi trùng;
  chặn bằng test mở rộng.
- `ws/index.ts` dễ mất block `project-field`/`intake` của fork; đọc lại diff từng
  block + test realtime hiện có.
- `database.ts` reset mới có thể flaky/deadlock nếu mất retry; giữ `retryOnDeadlock`
  và để shard integration trên CI xác nhận.
- Typecheck API/web toàn bộ dễ treo WSL; local chỉ scoped, để CI.

### Rollback / Migration
Không chạm DB schema. Revert commit P3 độc lập; openapi regenerate lại.

---

