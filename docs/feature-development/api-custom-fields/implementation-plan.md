# Implementation Plan: api-custom-fields
Version: 1 | Status: DRAFT

## Technical solution overview

Mở rộng `POST /api/project` để nhận thêm danh sách giá trị custom field và ghi chúng
trong **cùng transaction** với project. Không thêm endpoint mới, không đổi schema DB:
dùng lại `setProjectFieldValue` (đã có khoá `FOR UPDATE`, kiểm tra field thuộc workspace,
normalize/validate, upsert theo unique `(projectId, fieldId)`), chỉ cho nó nhận
transaction của caller. Nhờ vậy field/value sai làm rollback toàn bộ create.

Thứ tự ghi: `seedProjectFieldDefaults` trước, rồi upsert giá trị caller truyền — giá trị
caller đè lên default. Không publish event per-field trong transaction; `POST /project`
hiện cũng không publish gì, web refetch nhờ `invalidateQueries` sau create mutation.

## Phase list

| Phase | Name | Depends on | Result |
|---|---|---|---|
| P1 | Create project with custom field values | - | `POST /api/project` nhận `fields`, ghi atomic, test integration xanh |

---

## P1 - Create project with custom field values

### Objective

`POST /api/project` nhận `fields: [{ fieldId, value }]` (optional, tối đa 50) và đặt giá
trị custom field trong cùng transaction. FieldId sai / value sai format / field formula →
400 và **không** project nào được tạo.

### Scope

`apps/api/src/project/**`, `apps/api/src/project-field/controllers/set-project-field-value.ts`,
`tests/api-integration/project-field-lifecycle.test.ts`, `apps/docs/openapi.json`,
`docs/feature-development/api-custom-fields/**`

### Dependencies

Không. Không có migration.

### Tasks

- [ ] `set-project-field-value.ts`: tách phần ghi giá trị thành hàm nhận `tx`; tham số thứ 3 optional `transaction` — có thì chạy trong đó, không thì tự mở `db.transaction` như cũ. Vẫn publish `project-field.value_changed` ở wrapper.
- [ ] `project/schema.ts`: `createProjectBody` thêm `fields: z.array({ fieldId, value: string|null }).max(50).optional()` kèm mô tả OpenAPI.
- [ ] `project/controllers/insert-project.ts`: `NewProject.fields` optional; sau `seedProjectFieldDefaults` loop gọi `setProjectFieldValue(..., no-op publish, tx)`.
- [ ] `project/controllers/create-project.ts`: nhận `fields` và truyền xuống `insertProject`.
- [ ] `project/index.ts` route create: lấy `fields` từ body, truyền vào controller.
- [ ] Test integration: create kèm 2 field (1 text có default bị đè, 1 dropdown) → giá trị đúng; create với dropdown option không hợp lệ → 400 và số project không đổi.
- [ ] `pnpm openapi:check:fix`; chạy test file liên quan + typecheck `apps/api`.

### Expected Files

| File | Change |
|---|---|
| `apps/api/src/project-field/controllers/set-project-field-value.ts` | nhận transaction optional |
| `apps/api/src/project/schema.ts` | `fields` trong create body |
| `apps/api/src/project/controllers/insert-project.ts` | ghi fields trong transaction |
| `apps/api/src/project/controllers/create-project.ts` | tham số `fields` |
| `apps/api/src/project/index.ts` | route truyền `fields` |
| `tests/api-integration/project-field-lifecycle.test.ts` | 1 test case mới |
| `apps/docs/openapi.json` | regenerate bằng script |

### Acceptance Criteria

- AC1: Create với `fields` hợp lệ → project tồn tại và các value đúng; field có default bị giá trị caller đè.
- AC2: Create với fieldId không thuộc workspace / value sai format / field formula → 400, không có project mới (rollback).
- AC3: Body không có `fields` → hành vi cũ giữ nguyên (client cũ không breaking).
- AC4: Không phát sinh event per-field trong lúc create (transaction chưa commit).

### Test Requirements

- `pnpm --filter @kaneo/api exec vp test run --config vitest.integration.config.ts ../../tests/api-integration/project-field-lifecycle.test.ts` (Postgres `kaneo-dev-pg`, DB `*_test`).
- `pnpm --filter @kaneo/api typecheck`.
- `pnpm openapi:check` sau khi regenerate.

### Risk Assessment

- Lock `FOR UPDATE` trên project vừa insert trong cùng transaction: an toàn (row của chính tx).
- Field `formula` bị từ chối bởi `normalizeProjectFieldValue` — caller phải tự loại, không filter hộ.
- Giới hạn `max(50)` chặn body quá lớn; trùng fieldId trong mảng thì upsert lần lượt, giá trị cuối thắng.
- Import (`insertUnplacedProject`) không dùng `fields` — không đổi hành vi import.

### Rollback / Migration

Không có migration DB. Rollback = revert commit P1; body `fields` là optional nên không
ảnh hưởng client đang chạy.

---

## Change history

| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-13 | Bản đầu (light profile), dựa trên đề xuất `project-create-custom-fields/plan.md` | - |
