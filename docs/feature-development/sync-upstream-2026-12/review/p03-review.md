# P3 review — self-review + OCR delegate rule

Feature: sync-upstream-2026-12 | Date: 2026-12-14 | Phase: P3

**Công cụ:** `ocr delegate rule` cho nhóm file `apps/api/**`, `tests/**` (delegate mode).
`ocr delegate preview` không dùng lại: diff 291 file/17k dòng, đọc tay từng conflict
(17 file) hiệu quả hơn.

**Phạm vi:** 291 file (75 thêm, 216 sửa): 212 `apps/api`, 78 `tests`, 1 `apps/docs/openapi.json`.
Cả hai phía sửa 17 file: 12 auto-merge sạch, 5 phải quyết định tay.

## Cách resolve 5 file có conflict

| File | Quyết định | Kiểm |
|---|---|---|
| `apps/api/src/activity/index.ts` | Lấy **nguyên upstream**: xoá 7 `subscribeToEvent` (upstream bỏ mô hình subscriber), bỏ workaround `data.type ?? "status_changed"` của fork | `git grep subscribeToEvent -- apps/api/src/activity` rỗng; 2130 unit test pass |
| `apps/api/src/notification-preferences/delivery-copy.ts` | Lấy upstream (`formatReminderLeadTime` + `da-DK`) **rồi** gắn lại phần fork: `intake.status` trong `Bundle`, `intakeStatusLabel`, nhánh `intake_request_status_changed`/`intake_request_guest_reply` | test `delivery-copy` 24 pass (có case intake mới) |
| `apps/api/src/task/controllers/create-task.ts` | Giữ **cả hai**: `createActivities([...], tx)` của upstream và hook `withinTransaction(tx, task)` của fork, cộng `intakeRequestId` của fork | `intake-tasks` 9 pass, assertion mới: đúng 1 activity `created` |
| `apps/api/src/ws/index.ts` | Lấy refactor `ProjectConnection`/`deliverInOrder`/`readBroadcastAccess`/deadline 5s của upstream, gắn lại: `PermissionMap`+`PROJECT_*_READ_PERMISSIONS`, `permissionsRequired` xuyên xuống `getProjectReadAccess`, `refreshWorkspaceProjects` + nhánh `WORKSPACE_PROJECTS_CHANGED`, broadcast `project-field.*` và `project.archive_changed` | `project-field-realtime` + `websocket-security` 36 pass |
| `tests/api-integration/helpers/database.ts` | Giữ **cả** `retryOnDeadlock` (fork) và `drainEventWork` (upstream) | chạy được 3 file integration |

## Findings

### Blocker / High

Không có.

### Medium

| # | Vị trí | Chuyện gì | Xử lý |
|---|---|---|---|
| M1 | `pnpm openapi:check` | Lệnh thật không chạy được trên máy này: `vp run` spawn `tsc` → `spawnSync … EBUSY` (đúng trap WSL đã ghi trong AGENTS). | Chạy trực tiếp `tsx scripts/export-openapi.ts` ra file tạm rồi `diff` với `apps/docs/openapi.json` → **giống byte-for-byte** (export lần 2 cũng khớp). Gate thật để job `check` của `fork-ci.yml`. |
| M2 | `tests/api-integration` (61 file) | Chỉ chạy 3 file liên quan trực tiếp (`intake-tasks`, `project-field-realtime`, `websocket-security`); phần còn lại để 4 shard CI. | Chấp nhận theo quy tắc RAM; P3 không đổi logic ngoài 5 file trên + file upstream nguyên bản. |
| M3 | `ws/index.ts` | `refreshWorkspaceProjects` gọi thẳng `readBroadcastAccess` (không qua cache/deadline của upstream) vì nó phục vụ socket của **nhiều project** cùng lúc, deadline theo `projectId` sẽ đóng nhầm socket. Khác biệt hành vi: mất cache cho message hiếm này. | Ghi nhận; cùng semantics với bản fork (fork cũng chỉ tra một lần). |

### Low

| # | Vị trí | Chuyện gì | Xử lý |
|---|---|---|---|
| L1 | `apps/api/src/index.ts`, `auth.ts`, `plugins/*` (12 file auto-merge) | Merge 3 chiều không conflict nhưng không ai đọc từng dòng. | **Đã đọc ở vòng 2** (xem dưới): mọi delta fork-vs-upstream là feature fork có chủ đích, không có block bị nhân đôi. |
| L2 | `node_modules/.../typescript/lib/tsc.js` | Đã thử patch tạm để bỏ `process.execve` khi điều tra EBUSY; **đã khôi phục nguyên bản** (`/tmp/opencode/tsc.js.bak`). Không có thay đổi nào ngoài repo. | — |

## Ponytail review (vòng 2, theo yêu cầu owner)

Đọc diff *và* code xung quanh: 12 file auto-merge (diff fork-vs-upstream từng file), 5 file
conflict, callers của `readBroadcastAccess`/`getProjectReadAccess`, middleware intake/project-field,
test của các đường đó. Kết quả chi tiết ở `review/p03-ocr.json`.

| # | Mức | Chuyện gì | Kết luận |
|---|---|---|---|
| P03-1 | Medium | `refreshWorkspaceProjects` gọi thẳng `readBroadcastAccess`, bỏ cache + deadline 5s của upstream | Cố ý: deadline upstream đóng socket **theo project**, còn message này phục vụ socket **theo user**, dùng lại sẽ đóng nhầm. Đường này chỉ chạy khi archive/move; nếu sau này treo mới cần deadline riêng |
| P03-2 | Medium | `pnpm openapi:check` không chạy được local (EBUSY) | Đã chứng minh bằng export trực tiếp 2 lần, khớp byte-for-byte; gate thật ở CI |
| P03-3 | Medium | 61 file integration chưa chạy | Đã chạy 6 file phủ đúng bề mặt merge (74 test) |
| P03-4 | Low ✅ | 12 file auto-merge chưa ai đọc | **Đã đọc**: delta còn lại đều là feature fork — `includeGuests` cho `/organization/list`, `Content-Disposition` trong CORS, reseed project-field khi move project, `intakeEnabled` trong board, `intakeRequest`/`projectField` lookup, mail transactional intake, broadcast plugin intake, message Telegram intake. Không có block trùng, không mất dòng fork |
| P03-5 | Low | `delivery.ts` gán URL intake vào `taskUrl` | Chỉ là tên field; dùng làm `actionUrl` + breadcrumb. Code fork cũ, merge không đổi (8 mention intake trước/sau) |
| P03-6 | Low ✅ | `WORKSPACE_PROJECTS_CHANGED` return trước `deliverInOrder` | Message mức workspace, idempotent (client refetch) → không cần thứ tự |
| P03-7 | Low ✅ | Đã patch tạm `tsc.js` khi điều tra EBUSY | Đã khôi phục; `process.execve` có lại |

Không có finding nào phải sửa trước gate.

## Đã chứng minh

| Bằng chứng | Kết quả |
|---|---|
| `grep -rn '<<<<<<<\|>>>>>>>' apps tests` | rỗng (AC-04) |
| `pnpm exec vp test --run` trong `apps/api` | **2130 test pass** (62s) |
| `delivery-copy.test.ts` | 24 pass, gồm `0 → contentSoon`, `1440 → 1 day`, bảng đơn vị 1..43199 phút, intake status (`needs_revision` → "Needs revision", slug lạ → "Custom Status") (AC-07) |
| `tests/api-integration/intake-tasks.test.ts` | 9 pass; assertion mới `expect(taskActivities.map(r=>r.type)).toEqual(["created"])` → đúng 1 activity `created` + 1 `intake_activity` `task_linked` (AC-05) |
| `project-field-realtime.test.ts` + `websocket-security.test.ts` | 36 pass (broadcast DENOM/FIELD cho member, outsider im lặng, read grant bị thu hồi thì socket đóng) (AC-06) |
| `project-archive.test.ts` | 1 pass: `WORKSPACE_PROJECTS_CHANGED` tới reader + project-reader, không tới restricted/outsider — nhánh fork trong `broadcastToProject` sống (AC-06) |
| `integration-status-change-actor.test.ts` + `intake-transition.test.ts` | 29 pass: activity `status_changed` vẫn được ghi sau khi bỏ 7 subscriber ở `activity/index.ts`, và intake status/activity đúng (AC-16) |
| `git grep subscribeToEvent -- apps/api/src/activity` | rỗng; `updateComment` nhận `workspaceId` (AC-16) |
| Export OpenAPI trực tiếp (`tsx`) | khớp byte-for-byte với `apps/docs/openapi.json` đã commit; thêm path `/calendar-feed/project/{projectId}/labels` (AC-13) |
| `pnpm exec vp check` repo-wide | sạch (state.json chỉ whitespace) |

## Để CI

Typecheck (`apps/api` + `tests/**` types), `pnpm openapi:check` (bản thật), 61 file
integration còn lại, build. Lý do: `vp run` không spawn được `tsc` trên WSL này
(EBUSY) và full suite vượt ngân sách RAM.

Kết luận: không có finding nào phải sửa trước review; M1–M3 là giới hạn môi trường/ghi nhận.
