# P4 review — self review + OCR delegate

Feature: sync-upstream-2026-12 | Date: 2026-12-14 | Phase: P4
Base: `87c792ad0` | Diff: 173 file (33 thêm, 140 sửa), +6728/−1081

**Công cụ:** `ocr delegate preview` + `ocr delegate rule` (delegate mode) cho `apps/web/src/**`;
findings đầy đủ ở `review/p04-ocr.json`.

## Cách áp

- 163 file upstream-only: `git checkout upstream/main -- <path>`.
- 10 file cả hai phía sửa: merge 3 chiều với base `654267a92` → 9 file auto sạch,
  **1 conflict** ở `use-user-websocket.ts` (fork `WORKSPACE_PROJECTS_CHANGED` vs
  upstream `WORKSPACE_LABELS_UPDATED`): giữ **cả hai** nhánh `if` độc lập, rồi mở rộng
  test có sẵn để assert `resetQueries` + `invalidateQueries` (AC-08).
- `apps/web/package.json` không đụng (đã khớp upstream từ P2).
- `routeTree.gen.ts` không đụng: upstream không thêm/xoá route file (AC-13).
- Chỉ sửa tay thêm 1 dòng ở file fork `use-project-autosave.ts` (xem P04-1).
  Route `/settings/projects/$projectId/general` có `remountDeps: params.projectId`,
  nên mỗi project là một hook instance riêng — queue 1 slot của upstream là đủ,
  không cần đổi cấu trúc queue.

## Findings

### Blocker / High

Không có.

### Medium

| # | Vị trí | Chuyện gì | Xử lý |
|---|---|---|---|
| 1 ✅ | `use-project-autosave.ts` | **Mất dữ liệu thật**: autosave `await Promise.all(invalidateQueries)` trước khi flush queue. Khi rời project A lúc save 1 còn bay, edit cuối của A nằm trong queue; trang fork còn query `useGetProject` (badge archived) nên invalidation `["projects", workspaceId, projectId]` kéo thêm một refetch, flush resolve sau khi rời trang → edit A **không bao giờ được lưu**. Test mới của upstream (`project-general-page.test.tsx`) bắt được (2 call thay vì 3). | Sửa 1 dòng: `void Promise.all([...])` — invalidation vẫn chạy, flush không chờ refetch. Không đổi cấu trúc queue (P04-1 bản đầu định map theo project.id nhưng thừa vì route remount theo project). Test: page 2/2, autosave 8/8, 60 file/658 test |
| 2 | toàn `apps/web` | Chỉ chạy 60 test file bị P4 chạm (658 test), không chạy hết 478 file | Job `check` của CI chạy `pnpm --filter @kaneo/web test` trước tiên; local để CI theo quy tắc RAM |

### Low

| # | Vị trí | Chuyện gì | Xử lý |
|---|---|---|---|
| 3 ✅ | `packages/editor/dist` | `dist` build trước khi P2 sync `packages/editor/src` → test `task-description` mention đọc code cũ, fail giả | Rebuild package (file `dist` nằm trong .gitignore); test 10/10 sau đó. CI không bị vì có bước build |
| 4 ✅ | 10 file auto-merge | Merge sạch nhưng vẫn có thể rơi một phía | Đọc từng delta fork-vs-upstream: palette OKLCH, guest invite, intake notification, membership hook, project-fields nav, badge archived **và** `color-scheme`, label invalidation, guard `isCurrentProject` của upstream đều còn |

## Đã chứng minh

| Bằng chứng | Kết quả |
|---|---|
| 60 test file bị chạm | **60 file / 658 test pass** |
| `use-user-websocket-lifecycle.test.tsx` | 29 pass: `WORKSPACE_PROJECTS_CHANGED` → invalidate `projects` + `assigned-tasks`; `WORKSPACE_LABELS_UPDATED` → `resetQueries` + `invalidateQueries` (AC-08) |
| `project-general-page.test.tsx` + `use-project-autosave.test.tsx` | 2 + 8 pass (regression cho P04-1) |
| `task-description.test.tsx` | 10 pass (mention giữ label) |
| `pnpm i18n:check` | "All locale files are in sync with en-US" |
| `git diff --cached --name-status HEAD -- apps/web \| grep -c '^D'` | 0 xoá (AC-03) |
| `git diff --cached --quiet HEAD -- apps/web/src/routeTree.gen.ts` | unchanged (AC-13) |
| File component fork (intake/dashboard/custom-fields/project-fields/instance) bị sửa | 0 |
| `pnpm exec vp check` trên 173 file | sạch |

## Để CI

`pnpm --filter @kaneo/web test` (418 file còn lại), `pnpm typecheck` (gồm `apps/mobile` — AC-17),
`pnpm build`, `pnpm openapi:check`, lint repo-wide. Local không chạy vì RAM/`tsc` EBUSY.

Kết luận: 1 bug thật đã sửa kèm test hồi quy; không còn finding nào chặn gate.
