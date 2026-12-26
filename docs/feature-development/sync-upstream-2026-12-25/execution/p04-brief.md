# P4 brief - Web surface

### Objective
Áp thay đổi `apps/web` của upstream, resolve 2 conflict web (`use-user-websocket.ts`,
`use-custom-field-filters.test.tsx`), giữ toàn bộ UI fork.

### Scope
`apps/web/**`

### Dependencies
P2.

### Tasks
- [ ] Áp thay đổi upstream cho `apps/web/src/**`.
- [ ] `hooks/use-user-websocket.ts`: giữ import/invalidate `projectFieldKeys` của
      fork, nhận `refreshParentIndicators` của upstream.
- [ ] `hooks/use-custom-field-filters.test.tsx`: giữ cleanup comment/afterEach của
      fork (RTL cleanup) theo bản upstream.
- [ ] Mở rộng `hooks/use-user-websocket-lifecycle.test.tsx` cho cả `PROJECT_FIELD*`
      (projectFieldKeys) và event subtask (`refreshParentIndicators`), không tạo file mới.
- [ ] Giữ palette CSS fork, component intake/dashboard/custom-fields/project-fields/
      instance, plugin UI christmas.
- [ ] `routeTree.gen.ts`: regenerate nếu upstream thêm/xoá route; nếu không thì giữ
      nguyên (không sửa tay).

### Expected Files
`apps/web/src/**` (gồm `routeTree.gen.ts` nếu đổi)

### Acceptance Criteria
AC-03, AC-06, AC-10 (routeTree), AC-13

### Test Requirements
- `pnpm --filter @kaneo/web test -- <file hook test>` (scoped): test websocket pass.
- `grep -rn '<<<<<<<\|>>>>>>>' apps/web` rỗng.
- `git diff --quiet main -- apps/web/src/routeTree.gen.ts` hoặc diff khớp route file mới.
- Typecheck web chạy trên CI (local có thể treo).

### Risk Assessment
- Auto-merge có thể làm rơi CSS palette hoặc component fork (đã từng xảy ra). Chặn
  bằng `git diff --stat main...HEAD` + test web.
- Resolve `use-user-websocket` sai → mất invalidation của một phía; test P4 bắt.

### Rollback / Migration
Không chạm DB. Revert commit P4 độc lập.

---
