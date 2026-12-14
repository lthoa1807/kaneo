# P6 review — CI fix round 1

Feature: sync-upstream-2026-12 | Date: 2026-12-14 | Phase: P6
Base: `6e15a8690` | CI run: `49400714508` (1 job đỏ)

## Phạm vi

Một lỗi CI duy nhất, một file test của fork:
`tests/api-integration/project-field-table-security.test.ts`. Không sửa code sản phẩm.

## Chẩn đoán

| Bước | Bằng chứng |
|---|---|
| Job đỏ | `gh run view 49400714508 --json jobs` → chỉ `API integration (3)` failure; `check` + shard 1/2/4 success |
| Test đỏ | `requires project:read for custom roles and API keys` |
| Lỗi | `23505 duplicate key (workspace_id, role)=(workspace-…, limited)` trên `workspace_role_workspace_id_role_uidx` |
| Index từ đâu | `apps/api/drizzle/0079_unique_workspace_roles.sql` (upstream) |
| Vì sao test cũ xanh trước đây | test fork `INSERT` cùng `(workspace_id,"limited")` 2 lần (pha deny rồi pha allow); trước 0079 không có unique index |

Đây là bất biến mới của DB làm lộ một test cũ, không phải merge làm rơi hành vi.

## Fix

Pha "allow" đổi từ `INSERT` sang `UPDATE` đúng row `(workspaceId,"limited")` vừa tạo ở
pha "deny". Assert giữ nguyên: 403 (`MISSING_PERMISSION`) → 200 → API key 403
(`API_KEY_SCOPE`).

## Findings

| # | Severity | Nội dung | Trạng thái |
|---|---|---|---|
| 1 | — | Không có finding mới. Fix không đổi behavior test. | — |
| 2 | Low | Chỉ chạy 4 file integration liên quan local (30 test), không chạy 34 file có `workspaceRoleTable` | Đã rà tay 7 file có ≥2 insert: không file nào trùng `(workspace, role)` trong một test; phần còn lại do CI shard chạy |
| 3 | Low (lean) | UPDATE theo `(workspaceId, role)` cần import `and, eq` và 8 dòng; repo đã có pattern `.returning()` rồi update theo `id` (ngắn hơn ~3 dòng) | Không áp dụng ở round này — chờ owner quyết; hành vi y hệt |

## Bằng chứng

```
project-field-table-security.test.ts
project-field-definition-security.test.ts
workspace-activity.test.ts
read-permissions.test.ts
  -> 4 files / 30 tests pass

vp check (file sửa) -> sạch
```

## Để CI round 2

Push lại `sync/upstream-2026-12` để `fork-ci.yml` chạy lại; cần `check` + 4 shard xanh
(AC-14). Nếu còn đỏ: fix round 2, vẫn giới hạn 3 vòng.
