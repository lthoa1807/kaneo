# P9 review — Board payload and realtime (round 1)

Reviewer: agent · Scope: 2 file · Base: `4532ef2d7`

## Verdict

Ready to commit. **Không có gate local nào chạy được** (tsc/lint treo 124) — bằng chứng duy nhất là
`fork-ci.yml`, nên verdict nói "code đúng theo đọc + khớp `main:` byte-level", **không** nói "đã xanh".

## Acceptance criteria

| AC | Proof | Result |
|---|---|---|
| board payload có `intakeEnabled` | `get-tasks.ts:464` đặt đúng sau `includeSubtasks`, khớp `main:…:472` | **đúng theo đọc** |
| WS nhận project-field | `diff` khối `broadcastProjectFieldChange` + 2 `subscribeToEvent` với `main:` | **IDENTICAL** ✓ |
| `grep -c project-field ws/index.ts` | trước **0**, sau **3** (import, def_changed, value_changed) | **đạt** ✓ |
| không nới quyền khi broadcast | đọc helper: chỉ `{ type, workspaceId }`, không project/field id | **đạt** ✓ |
| AC-06 (`tsc` api) | **không chạy được local** (124) | **chờ CI** |
| AC-12 (`fork-ci.yml` 5 job) | chưa push | **chờ CI** |

## Đã kiểm, không thấy vấn đề

Import `../project-field/project-field-recipients` từ `apps/api/src/ws/` → file thật tồn tại;
`listProjectFieldRecipients` export dòng 29; `broadcastToUser` định nghĩa dòng 99 (dùng đúng chữ ký
`(userId, UserBroadcastMessage)`); `set-project-field-value.ts:106` publish `{ workspaceId }` khớp
`data.workspaceId` mà helper kiểm `typeof === "string"`. Không `any`, không `var`, không `==`;
`const _exhaustive: never` vẫn còn. Không đụng `apps/web`, không đụng DB, không đổi action type.

## Risk

- Nếu WS vẫn timeout: không phải do thiếu đầu nhận mà do `listProjectFieldRecipients` trả rỗng trong
  test ngữ cảnh → phải change request (đọc recipients + fixture). Không tự vá.
- `get-tasks` thêm field vào response **đã có** trong zod schema (`task/response.ts:162`) nên
  `openapi.json` không đổi; nếu `openapi:check` báo diff thì đó là finding mới, không phải P9.

## Not checked

`tsc apps/web`, 4 shard full, `pnpm i18n:check`, `openapi:check` — **không chạy** (local treo /
không liên quan).
