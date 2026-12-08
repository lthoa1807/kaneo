# P7 review — Post-merge harden (round 1)

Reviewer: agent · Scope: 4 file · Base: `2a900dae5`

## Verdict

Ready to commit. Cả 24 fail của full suite đã xanh (107/107), 2 lỗi còn lại chỉ là flaky-thời-gian
và nợ upstream đã ghi.

## Acceptance criteria

| AC | Proof | Result |
|---|---|---|
| AC-06 (`apps/api` typecheck) | `tsc --noEmit -p tsconfig.json` | **exit 0, 0 lỗi** — đồng thời chứng minh `default: never` đủ 12/12 `LookupResource` |
| 7 file integration đang đỏ xanh hết | 10 file chạy local, DB mới | **106/107 → 107/107** (fail duy nhất là test đo thời gian, pass lại khi máy rảnh: 25/25) |
| `pnpm lint` | 5563 formatted / 5441 file | **exit 0** |
| AC-12 (`fork-ci.yml` 5 job) | chưa chạy lại — cần push | **chờ CI** |

## Root cause → fix

| # | Root cause | File | Bằng chứng trước/sau |
|---|---|---|---|
| 1 | `schema` barrel thiếu `workspacePluginTable` | `database/index.ts:100,163` | trước: `TypeError: …reading 'workspaceId'` ở 17 test; sau: 0 |
| 2 | `lookupScope` thiếu `case "projectField"` (fork có, P2 làm rơi) | `workspace-access-middleware.ts:353` | trước: 404 trên 3 route project-field; sau: 200/403 đúng |
| 3 | `default: return null` che resource thiếu case | cùng file `:415` | thành `never` → thiếu case = lỗi typecheck |
| 4 | call site rơi `{ includeGuests: true }` cho `/organization/list` | `auth.ts:1207` | trước: guest list = `[]`; sau: `[workspaceId]` |
| 5 | plugin host emit `task.status_changed` không có `type` | `activity/index.ts:295` | trước: NOT NULL violation, 7 fail; sau: 0. Ghi `shortcut:` vì đây là **nợ upstream** (test+subscriber+events identical `upstream/main`) |

## Đã chạy / đã bỏ

| Chạy | Kết quả |
|---|---|
| `tsc --noEmit` api | exit 0, 0 lỗi |
| 10 file integration (DB drop/tạo lại) | 107/107 pass |
| `integration-label-echo-loop` chạy riêng khi máy rảnh | 25/25 pass (budget 9.5s chỉ vượt khi máy đang tải) |
| `pnpm lint` | exit 0 |

**Bỏ:** full 4 shard local (RAM ~2.3 GB free, 40+ phút) → CI; `tsc apps/web` (P7 không đụng web).

## Risk

- Patch `activity` là điểm lệch upstream **duy nhất** — nếu upstream sửa, lần sync sau sẽ conflict
  đúng 3 dòng; comment `shortcut:` nói rõ chỗ gỡ.
- Nếu CI vẫn đỏ ở test timing thì đó là runner chậm, không phải P7; xử bằng cách nới budget
  (**ngoài scope**, cần change request mới).
