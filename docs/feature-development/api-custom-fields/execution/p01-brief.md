# P1 brief — Create project with custom field values

Feature: api-custom-fields | Phase: P1 | Base SHA: 221353320
Scope: `apps/api/src/project/**`, `apps/api/src/project-field/controllers/set-project-field-value.ts`,
`tests/api-integration/project-field-lifecycle.test.ts`, `apps/docs/openapi.json`,
`docs/feature-development/api-custom-fields/**`

## Objective

`POST /api/project` nhận `fields: [{ fieldId, value }]` (optional, tối đa 50) và đặt giá
trị custom field trong cùng transaction. FieldId sai / value sai format / field formula →
400 và không project nào được tạo.

## Tasks

- [ ] `set-project-field-value.ts`: tách phần ghi giá trị thành hàm nhận `tx`; tham số thứ 3 optional `transaction` — có thì chạy trong đó, không thì tự mở `db.transaction`. Wrapper vẫn publish `project-field.value_changed`.
- [ ] `project/schema.ts`: create body thêm `fields: z.array({ fieldId, value: string|null }).max(50).optional()` + mô tả OpenAPI.
- [ ] `project/controllers/insert-project.ts`: `NewProject.fields` optional; sau `seedProjectFieldDefaults` loop gọi `setProjectFieldValue(..., no-op publish, tx)`.
- [ ] `project/controllers/create-project.ts`: nhận `fields`, truyền xuống `insertProject`.
- [ ] `project/index.ts` route create: lấy `fields` từ body, truyền vào controller.
- [ ] Test integration: create kèm 2 field (text có default bị đè, dropdown) → giá trị đúng; create với dropdown option không hợp lệ → 400 và số project không đổi.
- [ ] `pnpm openapi:check:fix`; chạy test file + typecheck `apps/api`.

## Acceptance Criteria

- AC1: Create với `fields` hợp lệ → project tồn tại, value đúng, field default bị đè.
- AC2: fieldId không thuộc workspace / value sai format / field formula → 400, không có project mới.
- AC3: Không có `fields` → hành vi cũ giữ nguyên.
- AC4: Không publish event per-field trong lúc create.

## Test Requirements

- `pnpm --filter @kaneo/api exec vp test run --config vitest.integration.config.ts ../../tests/api-integration/project-field-lifecycle.test.ts`
- `pnpm --filter @kaneo/api typecheck`
- `pnpm openapi:check` sau regenerate.

## Dependencies / Rollback

Không migration. Rollback = revert commit P1.
