# P8 review — Integration leftovers (round 1)

Reviewer: agent · Scope: 2 file (1 sửa + 1 xoá) · Base: `75028b917`

## Verdict

Ready to commit. **Không có gate local nào chạy được** (tsc/lint treo 124) — bằng chứng duy nhất
là `fork-ci.yml`, nên verdict này chỉ nói "code đúng theo đọc", **không** nói "đã xanh".

## Acceptance criteria

| AC | Proof | Result |
|---|---|---|
| `intakeEnabled` được ghi khi PUT project | đọc `apps/api/src/project/index.ts:540-548` khớp `main:` cùng tên (2 chỗ), `update-project.ts:20-21` nhận tham số thứ 10, `project/schema.ts:28` còn cờ ở body | **đúng theo đọc** |
| test stale không còn tham chiếu | `git grep 'session-lock-budget' -- tests apps/api/src` = **0** | **đạt** |
| coverage lease thay thế còn | `request-lease.test.ts`, `request-lease-pool-capacity.test.ts`, `request-lease-shutdown.test.ts`, `request-lock-pooling.test.ts` — 4 file, **success** ở run `47168460626` | **đạt** |
| AC-06 (`tsc` api) | **không chạy được local** (124) | **chờ CI** |
| AC-12 (`fork-ci.yml` 5 job) | chưa push | **chờ CI** |

## Đã kiểm, không thấy vấn đề

Không `any`/`var`/`==`; `intakeEnabled` đi qua `z.boolean().optional()` sẵn có (không nới quyền:
middleware `fromProject` + `project:update` vẫn gate trước); không thêm route/schema nên
`openapi.json` không đổi; không đụng `apps/web`; không đụng DB.

## Risk

- Patch `intakeEnabled` là chép lại đúng bản `main:` nên rủi ro thấp; nếu CI vẫn `false` thì lỗi
  nằm ở `updateProjectCtrl` (ngoài scope) → phải change request.
- Xoá test là mất 1 file test; bù lại đã có 4 file test lease. Nếu upstream khôi phục
  `session-lock-budget`, `git revert` commit P8 là đủ.

## Not checked

`tsc apps/web`, full 4 shard, `pnpm i18n:check`, `openapi:check` — **không chạy** (local treo / không
liên quan). CI là gate.
