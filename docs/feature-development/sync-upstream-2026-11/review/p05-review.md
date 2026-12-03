# P5 review — Semantic, OpenAPI, final gates (round 1)

Reviewer: agent · Scope: 15 file thay đổi + 2 artifact · Base: `bfb9768c4`

## Verdict

Ready to commit. Mọi deviation so với plan đều được ghi lại kèm lý do và có test chứng minh.

## Acceptance criteria

| AC | Proof | Result |
|---|---|---|
| AC-06 (`apps/api` typecheck) | `tsc --noEmit -p tsconfig.json` | **exit 0, 0 lỗi** |
| AC-12 (`pnpm lint`) | 5563 formatted / 5441 file | **exit 0, 0 warning** |
| AC-13 (i18n) | `pnpm i18n:check` 21 locale | **exit 0** |
| H1 — một nguồn sự thật cho toggles | `integrations/schema.ts` = upstream (0 diff); `telegramEventToggles` chỉ ở `event-schemas.ts`; `git grep` import toggles từ `integrations/schema` = 0 | **đạt** |
| `create-task` giữ hợp đồng 2 bên | trả `{ createdTask, workspaceId }` (upstream) trong tx **và** gọi `withinTransaction(tx, task)` + ghi `intakeRequestId` (fork); caller `task/index.ts` + `intake/controllers/attach-intake-task.ts` không phải sửa | **đạt** |
| `attach-intake-task` ghi `intake_activity` cùng transaction | dùng `withinTransaction` của `create-task` (đã kiểm call site) | **đạt, không sửa file** |
| `move-project` bắn cả 2 loại event | `project-field.value_changed` ×2 (source + target) **và** `project.moved`; `deleteProjectFieldValuesForProject` trước khi đổi workspace, `seedProjectFieldDefaults` sau | **đạt** |
| `project-views.ts` có `"intake"`, không có `"gantt"` | upstream base (`PluginLayoutId`) + `"intake"` vào `ProjectRoute` + `PROJECT_ROUTE_PATHS`; `gantt` do plugin `@kaneo/gantt` cung cấp qua `pluginLayouts` | **đạt** |
| Module gantt nội bộ không còn | `git grep -l '@/components/gantt' -- apps/web/src` = 0 | **đạt** |
| `routeTree.gen.ts` regenerate | +196 dòng, **39** reference intake; sinh bởi vite plugin, dev process đã kill (không còn tiến trình) | **đạt** |
| OpenAPI regenerate | `apps/docs/openapi.json`: **226 path** (+19 intake/project-field); chạy lại generator → **raw byte-identical** | **đạt** |
| Test web (72 file chạm) | **489/489 pass** — 6 file đỏ ở P4 đã xanh | **đạt** |
| Test api toàn bộ | 251 file / **2009 pass** | **đạt** |

## Deviation — `migrate-preferences.ts` giữ nguyên upstream

Plan ghi "palette đi vào `migratePreferences`". Tôi thử rồi revert vì:

1. `migrate-preferences.test.ts` ràng buộc **identity**: `migratePreferences(calendar, 0)` phải
   `toBe` chính object đó, `migratePreferences({taskLayout:"gantt"}, 1)` cũng vậy.
2. `migrate` của zustand chỉ chạy khi version **cũ hơn** `PREFERENCES_VERSION`; palette là field
   mới có default `"kaneo"`, không cần bump version → migrate không phải chỗ của nó.

Vì vậy palette normalize nằm trong `onRehydrateStorage` (cùng chỗ với `weekStartsOn` của
upstream), còn `migratePreferences` giữ đúng việc: `taskLayout: "gantt"` →
`plugin:gantt:timeline`. Test `migrate-preferences.test.ts` **không sửa một dòng nào**.

## Deviation — thêm mock vào `project-layout.test.tsx`

`ProjectLayout` hợp nhất gọi `useIntakeSurfaces()` → `useActiveWorkspace()` → `useParams()`.
Test cũ mock `@tanstack/react-router` không có `useParams` và không mock intake surfaces, nên 8/8
test đỏ với `No "useParams" export…` / `No QueryClient set`. Đã thêm 2 mock (7 dòng), không đổi
assertion nào; 8/8 xanh. Đây là lý do file test này cần vào `P5.scope`.

## Không chạy local (bắt buộc trước G4)

| Gate | Vì sao | Ai trả lời |
|---|---|---|
| `tsc` `apps/web` (`tsconfig.app.json`) | WSL 9.7 GB, đã từng swap | job `check` của `fork-ci.yml` |
| `pnpm build` toàn repo | cùng lý do RAM | job `check` của `fork-ci.yml` |
| **e2e tay `/requests`** | `fork-ci.yml` **không có** job e2e/smoke | **người**, theo `docs/feature-development/guest-request-tracking/review/e2e-runbook.md`; ghi kết quả vào `execution/p05.md` |

`pnpm openapi:check:fix` không chạy được trên WSL (`process.execve EBUSY` khi script spawn
`pnpm`); tôi chạy đúng 2 bước bên trong bằng `node --import tsx scripts/export-openapi.ts` và so
raw output — identical. Job `check` sẽ chạy lại script thật.

## Migration

5 upstream migration (74–78) đã gộp vào `0079_rainy_stone_men.sql` ở P1 (idempotent,
`ADD COLUMN IF NOT EXISTS`). P2–P5 **không** đụng DB. Việc chạy thật trên VPS DB là bước
cursor-reset trong `runbook-cursor.md` (AC-14), thực hiện sau G4.
