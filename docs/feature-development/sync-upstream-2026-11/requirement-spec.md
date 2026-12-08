# Requirement Specification: sync-upstream-2026-11
Version: 1 | Status: CLOSED (2026-12-08)

- Branch `sync/upstream-2026-11` đã merge vào `main` qua PR #27, merge commit `525c82ea936c`.
- G4 approved (2026-12-08). Fork CI 5/5 pass trên `6547c6e2`; e2e chạy thật trên UAT
  (`uat-upstream-2026-11`, báo cáo `dogfood-output/uat-upstream-20261208/report.md`).
- Còn lại ngoài phạm vi branch: deploy VPS theo
  [`runbook-production-deploy.md`](./runbook-production-deploy.md) — phải lùi cursor
  `drizzle.__drizzle_migrations` trước khi start image mới.

## 1. Goal and context

Fork `lthoa1807/kaneo` đứng sau `usekaneo/kaneo` 171 commit (127 non-merge) kể từ
merge-base `8d9eea2d4`. Upstream đã ship plugin system (WIP), Tangled integration,
calendar drag-reschedule, Telegram custom Bot API server, workflow mappings, và
khoảng 60 bug fix (web, api, plugins, editor, roles, i18n). Trong khi đó fork đã
develop riêng: intake portal / guest request tracking, workspace dashboard
overview, workspace + project custom fields, Telegram intake notifications, UAT
stack và bộ CI riêng.

Mục tiêu: merge `upstream/main` vào branch `sync/upstream-2026-11`, resolve 38
file conflict, và chứng minh bằng gate rằng **không tính năng nào của fork bị
mất** và **5 migration của upstream thực sự chạy được** trên DB đã cài từ fork
(VPS đang chạy).

## 2. User stories

- Là **maintainer của fork**, tôi muốn nhận được fix và feature mới của upstream
  mà không phải tự bảo trì một nhánh riêng của ~1000 file.
- Là **người dùng của fork**, tôi muốn intake portal, dashboard, custom fields
  vẫn hoạt động y như trước sau khi sync.
- Là **người vận hành VPS**, tôi muốn có một bước migration rõ ràng, chạy được
  trên DB đang chạy, không mất dữ liệu và không phải đoán.
- Là **reviewer**, tôi muốn thấy diff chia theo lớp để đọc được, thay vì một
  commit 1800 file.

## 3. Actors and roles

| Actor | Trách nhiệm |
|---|---|
| Maintainer của fork | chạy sync, resolve conflict, chịu trách nhiệm nội dung merge |
| Người dùng staff của workspace | dùng board, backlog, calendar, gantt, intake queue, custom fields, dashboard |
| Guest (role `guest`) | gửi và theo dõi intake request qua guest portal |
| Người vận hành VPS | backup, chạy migration một lần, deploy image |
| Reviewer / CI | gate `ci.yml`, `ocr` delegate mode |

## 4. Business rules

| ID | Rule |
|---|---|
| BR-01 | Không được mất bất kỳ tính năng nào của fork. Mọi key i18n, route, component, migration của fork phải còn. |
| BR-02 | Merge thuần: giữ lịch sử cả hai phía. Không squash, không rebase, không `-X ours`/`-X theirs`. |
| BR-03 | Drizzle áp migration theo `when > max(created_at)` trong `drizzle.__drizzle_migrations`, không theo số thứ tự (`drizzle-orm@0.45.4`, `pg-core/dialect.cjs:59-70`). Timestamp là hợp đồng. |
| BR-04 | Không sửa file migration của upstream. Mọi thay đổi SQL phải nằm trong file của fork, để lần sync sau không phải sửa lại. |
| BR-05 | Gantt do plugin của upstream đảm nhiệm. Không giữ component gantt nội bộ của fork. |
| BR-06 | Không nâng version dependency nào ngoài những gì merge mang theo. |
| BR-07 | Một PR duy nhất: 5 commit thường theo lớp (C1–C5), cộng **một** merge commit `--no-ff` do người dùng thực hiện **sau G4** để ghi lineage. Agent không merge. |
| BR-08 | Commit chỉ sau khi phase được duyệt (tactus S5). |
| BR-09 | Gantt plugin của upstream là WIP: build xanh là đủ cho feature này, không hứa hoàn chỉnh. |

## 5. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Nội dung `upstream/main` (`654267a92`) được áp lên `sync/upstream-2026-11` theo 5 lớp bằng commit thường (không squash, không rebase). Merge commit thật (`--no-ff`) do **người dùng** thực hiện sau G4. | Must |
| FR-02 | Sau merge, các feature upstream có mặt và build được: plugin host + web plugin lib + plugin gantt, Tangled integration, calendar drag-reschedule, Telegram custom Bot API server, workflow mappings, scheduled job occurrence, durable label deletion. | Must |
| FR-03 | Sau merge, các feature của fork còn nguyên và hoạt động: intake portal (staff `/…/requests` + guest `/…/requests`), dashboard overview, workspace + project custom fields, Telegram intake notification, UAT stack, `fork-ci`/`fork-images`/`uat-image` workflows. | Must |
| FR-04 | API gắn route theo cấu trúc upstream (`public-routes.ts` + `authenticated-routes.ts`); route riêng của fork (`/config`, `/intake`, `/project-field`) được đăng ký trong `authenticated-routes.ts`. | Must |
| FR-05 | Gantt do plugin phục vụ. URL `/gantt` vẫn mở được (redirect sang `/plugin/gantt/timeline`). Preference đã lưu `taskLayout: "gantt"` tự chuyển sang `"plugin:gantt:timeline"`. Không còn component gantt nội bộ. | Must |
| FR-06 | Migration: journal + snapshot phản ánh upstream (0074–0078); phần schema của fork nằm trong **một** migration mới sinh bằng `db:generate`; migration đó idempotent; có bước SQL một lần cho DB đã cài từ fork, ghi trong runbook VPS. | Must |
| FR-07 | `i18n/en-US.json` và 20 locale khác giữ **cả** key upstream và key của fork; `pnpm i18n:check` pass. | Must |
| FR-08 | `create-task` trả `{ createdTask, workspaceId }`, vẫn gọi hook `withinTransaction`; mọi caller cập nhật theo; `attach-intake-task` vẫn ghi `intake_activity` trong cùng transaction. | Must |
| FR-09 | `move-project` vẫn publish `project-field.value_changed` cho cả workspace nguồn và đích, đồng thời publish `project.moved` của upstream. | Must |
| FR-10 | `apps/docs/openapi.json` được regenerate và commit; `pnpm openapi:check` pass. | Must |
| FR-11 | `apps/web/src/routeTree.gen.ts` được regenerate, không merge tay. | Must |
| FR-12 | Có bằng chứng CI xanh trên branch từ **workflow của fork** (`.github/workflows/fork-ci.yml`, repo `origin`): job `check` (lint, `i18n:check`, `openapi:check`, typecheck, build) và job `integration` (4 shard). Fork không có `ci-result`, không có `smoke`/`docker-build`/`storage` — không hứa những gate đó. | Must |

## 6. Non-functional requirements

- **Không mất dữ liệu:** DB đã cài từ fork phải upgrade được, kể cả DB đã lỡ
  migration 0073 cũ (cột `project.include_subtasks`).
- **Không im lặng:** nếu 5 migration upstream bị bỏ qua, phải phát hiện được.
  Bằng chứng bắt buộc là `db:migrate` trên DB dựng lại từ `main`, không phải
  `db:generate` sạch.
- **Idempotent:** migration mới của fork chạy lại được trên DB đã có bảng/cột.
- **Tương thích:** không đổi URL, không đổi shape preference đã lưu, không đổi
  contract public ngoài `create-task` (nội bộ).
- **Accessibility:** không có màn hình mới nên không phát sinh yêu cầu a11y mới;
  không được làm giảm a11y hiện có ở các màn hình bị resolve conflict.
- **Tài nguyên:** mọi gate nặng (typecheck `apps/web` toàn bộ, integration,
  build, docker, e2e) chạy trên GitHub Actions. Local chỉ scoped, vì WSL ~9.7 GB.
- **Truy vết:** mỗi quyết định resolve conflict ghi trong `execution/pNN.md` của phase tương ứng.

## 7. Edge cases

| ID | Case | Xử lý mong đợi |
|---|---|---|
| EC-01 | DB mới tinh | chạy 0074–0079 sạch, không cần bước tay |
| EC-02 | DB đã cài từ fork (cursor `1795991540874`) | chạy SQL lùi cursor trong runbook rồi `db:migrate`: 74–78 chạy lần đầu, 0079 idempotent |
| EC-03 | DB đã lỡ migration 0073 cũ (thiếu `include_subtasks`) | 0079 phải giữ `ADD COLUMN IF NOT EXISTS` của bản repair 0075 |
| EC-04 | Người dùng đã lưu `taskLayout: "gantt"` | `migratePreferences` đổi sang `plugin:gantt:timeline`, không reset preference khác |
| EC-05 | Deep link `/gantt?taskId=…` | redirect giữ `taskId` |
| EC-06 | Guest mở route staff (board/backlog/…) | guest guard vẫn chặn như trước merge |
| EC-07 | Telegram integration đã connect trước merge | key `intakeRequestCreated` mặc định `true` theo `normalizeTelegramConfig`; hành vi mới phải ghi trong PR description |
| EC-08 | Merge bị dừng giữa đường | branch có thể abort/resume, không mất commit đã duyệt |
| EC-09 | `pnpm install` với lockfile của upstream fail | dừng, báo, không tự nâng version (BR-06) |
| EC-10 | File untracked có sẵn từ trước | không xoá, không đưa vào phase scope |

## 8. Acceptance criteria

| ID | Verifiable criterion | Linked FR |
|---|---|---|
| AC-01 | Trước G4: `git diff --name-only upstream/main HEAD` chỉ còn các path fork sở hữu cố ý (13 file semantic + i18n + drizzle meta + routeTree.gen.ts). Sau khi người dùng merge: `git log --merges -1` có parent thứ hai = `654267a92`. | FR-01 |
| AC-02 | `git diff --stat main...HEAD` không xoá file nào thuộc `apps/api/src/intake`, `apps/api/src/project-field`, `apps/api/src/custom-field`, `apps/web/src/components/intake`, `apps/web/src/components/custom-fields`, `apps/web/src/components/dashboard`, `i18n/` (trừ thay đổi nội dung). | FR-03, BR-01 |
| AC-03 | `git grep -n '"gantt"' -- apps/web/src/components/project/views/project-views.ts apps/web/src/store/user-preferences.ts` không còn match trong union `ProjectView`/`TaskLayout`; `git grep -l '@/components/gantt' -- apps/web/src` rỗng. | FR-05 |
| AC-04 | `pnpm i18n:check` pass; key fork (`intake:portal.*`, `workspaceProjectFields`) có mặt ở `en-US.json` và `vi-VN.json`; key upstream (`tasks:view.backlog`, plugin keys) có mặt. | FR-07 |
| AC-05 | `grep -rn "api.route(\"/intake\"\|api.route(\"/project-field\"" apps/api/src` khớp trong `authenticated-routes.ts`. | FR-04 |
| AC-06 | `pnpm --filter @kaneo/api typecheck` pass local; typecheck `apps/web` pass trong job `check` của `fork-ci.yml` trên CI. | FR-08, FR-09 |
| AC-07 | Test `attach-intake-task` (integration) pass trên CI: task được tạo và `intake_activity` có row `task_linked` trong cùng transaction. | FR-08 |
| AC-08 | Trên DB dựng lại từ `main` sau bước cursor: `db:migrate` exit 0 và `\dt` có `plugin_storage`, `workspace_plugin`, `label_deletion`, `tangled_integration_state`, `tangled_task_ownership`, và `task.status_revision` tồn tại. | FR-06, NFR "không im lặng" |
| AC-09 | `pnpm --filter @kaneo/api db:generate` chạy hai lần liên tiếp không sinh file mới lần thứ hai. | FR-06 |
| AC-10 | `pnpm openapi:check` pass và `apps/docs/openapi.json` nằm trong diff của PR. | FR-10 |
| AC-11 | `apps/web/src/routeTree.gen.ts` không còn marker conflict; số route khớp danh sách file trong `apps/web/src/routes/`. | FR-11 |
| AC-12 | `gh run list --workflow=fork-ci.yml --branch <branch> --limit 1` rồi `gh run view <id> --json jobs`: mọi job (`check`, `integration` × 4) đều `success`. | FR-12 |
| AC-13 | File untracked có sẵn vẫn còn sau khi xong feature. | EC-10 |
| AC-14 | Runbook `docs/superpowers/plans/2026-11-30-update-kaneo-vps-existing.md` chứa bước SQL cursor ngay trước lệnh `db:migrate`. | FR-06 |
| AC-15 | Mọi path `git diff --name-only 8d9eea2d..upstream/main` trừ 38 file conflict và 9 file upstream xoá đều khớp `upstream/main`: `git diff --quiet upstream/main HEAD -- <danh sách đó>`. | FR-01, FR-02 |

## 9. Out of scope

- Port các fix của fork ngược lên upstream.
- Làm plugin system của upstream hoàn chỉnh hơn mức build xanh.
- Thiết kế lại UI/UX, kể cả màn hình gantt mới của plugin.
- Đồng bộ riêng `apps/mobile` ngoài việc nó build được trong gate.
- Tạo release, tag, hay chạy deploy lên VPS (người vận hành làm theo runbook).
- Nâng version dependency không đến từ merge.
- Sửa các file untracked có sẵn từ trước.

## 10. Open questions

(không còn — đã chốt với người dùng: profile `standard`, gantt theo upstream,
VPS đang chạy nên bước cursor là bắt buộc)

## 11. Change history

| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-03 | Bản đầu, chuyển từ `docs/superpowers/specs/2026-11-30-upstream-sync-design.md` | — |
| 2 | 2026-12-03 | Người dùng chọn **O2** sau khi thí nghiệm chứng minh git không cho commit khi còn file unmerged, và hook tactus chặn merge khi feature đang active. Nên: merge là hành động của người dùng sau G4, agent áp nội dung upstream theo lớp bằng commit thường. Quote: "thực hiện 2" | Đổi BR-07, FR-01, AC-01; thêm AC-15. Không đổi FR-02…FR-12, NFR, edge case. Original G1 approval vẫn nguyên trong `approvals.md`; thay đổi này được nêu rõ trong `review/gate-G3.md` để G3 phủ luôn. |
| 3 | 2026-12-03 | Người dùng sửa cách verify: repo `origin` có CI fork riêng, phải dùng flow đó. Quote: "trên repo origin có Ci fork riêng, sử dụng flow này" | Đổi FR-12, AC-06, AC-12: `fork-ci.yml` (job `check` + `integration`), bỏ `ci-result` và các gate upstream không tồn tại ở fork. Không đổi phần còn lại. |
