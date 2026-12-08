# P2 brief: API surface

Feature: sync-upstream-2026-11 | Scope: apps/api/src/**, apps/api/package.json

## P2 - API

### Objective

`apps/api/src` chạy theo cấu trúc upstream, route riêng của fork vẫn đăng ký.

### Scope

`apps/api/src/**`, `apps/api/package.json`

### Dependencies

P1.

### Tasks

- [ ] `git checkout upstream/main -- apps/api/src` (trừ các file để dành cho P5:
      `task/controllers/create-task.ts`, `intake/controllers/attach-intake-task.ts`,
      `project/controllers/move-project.ts`, `integrations/schema.ts`,
      `integrations/event-schemas.ts`, `telegram-integration/schema.ts`)
- [ ] `git rm apps/api/src/integrations/response.ts` nếu P5 chưa xử lý
- [ ] Thêm `/config`, `/intake`, `/project-field` vào `authenticated-routes.ts`
- [ ] Xác nhận logic `Content-Disposition` của fork đã có nhà ở
      `public-asset-routes.ts`, không còn helper mồ côi trong `index.ts`
- [ ] Giữ `intake/` và `project-field/` của fork (upstream không có)

### Expected Files

- `apps/api/src/**` (trừ 6 file để dành P5)
- `apps/api/package.json`

### Acceptance Criteria

- AC-05 (route fork trong `authenticated-routes.ts`)
- AC-02 (không xoá file intake/project-field/custom-field của fork)
- AC-15 (path upstream sở hữu khớp `upstream/main`, trừ file conflict)

### Test Requirements

- `pnpm --filter @kaneo/api typecheck`
- `pnpm --filter @kaneo/api test` (unit)
- `pnpm openapi:check` (kỳ vọng đỏ cho tới P5 — ghi lại, không sửa)

### Risk Assessment

`apps/api/src/index.ts` local 1213 dòng bị tách thành `public-routes.ts` +
`authenticated-routes.ts`; chỉ 12 dòng local là thật (2 import + 2 mount + 3 type
union), nên rủi ro thấp. Rủi ro chính là bỏ sót route fork.

### Rollback / Migration

Không đụng DB.

---

