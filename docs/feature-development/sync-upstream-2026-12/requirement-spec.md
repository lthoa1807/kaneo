# Requirement Specification: sync-upstream-2026-12

Version: 1 | Status: DRAFT

## 1. Goal and context

Fork `lthoa1807/kaneo` (`main` = `a1e91cd78`, 2026-12-14) đứng sau
`usekaneo/kaneo` (`upstream/main` = `227bb5a7e`, 2026-12-13) **28 commit**
(27 non-merge) kể từ merge-base `654267a92`. Upstream 28 commit này gồm:

- **Security / data integrity forward-port từ maintenance 2.51–2.53**: auth
  lifetime + API key rate window (`0079`/`0081` guards), OAuth/MCP state,
  comment author đọc trong transaction, task mutation/move history trong
  transaction, label ownership/transfer, private mobile media, workspace
  notices, import retry bounds, graceful shutdown (drain pending work).
- **Board / calendar / bulk fixes**: guard board update, giữ ngày calendar,
  bulk backlog, task start/due-date range, reorder lớn, edit column.
- **Web**: `@mentions` trong task description, slash menu không tràn viewport,
  bỏ `will-change-transform` gây mờ chữ, Danish + zh-CN i18n.
- **Integrations**: creator attribution cho GitHub/GitLab/Gitea webhook,
  issue restore/replay/retry, Tangled maintenance reconcile.
- **Infra**: Helm extra pod labels/volumes, Better Auth 1.7.29, GitHub Actions
  bumps, upstream chuyển integration branch sang `develop`.

Trong khi đó fork đã đi trước 165 non-merge commit: intake portal + guest
requests, Telegram intake notifications, dashboard overview, workspace/project
custom fields (description, label metadata, display label, tạo project kèm
value), archive/restore project + include-archived, instance admin (roles,
settings, webhooks), plugin host + plugin telegram, scheduled job occurrence,
durable label deletion, CLI, UAT stack và CI riêng của fork.

Dry-run merge `upstream/main` vào `main` cho **13 file conflict** (6 ngữ nghĩa,
4 drizzle meta/journal, 2 i18n locale, 1 test helper) và 57 file hai phía cùng
sửa (44 file auto-merge vẫn phải đọc lại theo lớp). Mục tiêu: nhận đủ fix của
upstream mà **không mất tính năng fork**, **3 migration upstream thực sự chạy**
trên DB đã cài từ fork, và chứng minh bằng gate của fork.

## 2. User stories

- Là **maintainer của fork**, tôi muốn nhận fix bảo mật và bug fix của upstream
  theo từng lớp đọc được, để không phải tự bảo trì một nhánh lệch ngày càng xa.
- Là **người dùng staff của workspace**, tôi muốn board, backlog, calendar, gantt,
  intake queue, custom fields, dashboard, mention, archive/restore vẫn hoạt động
  y như trước sau sync.
- Là **guest**, tôi muốn guest portal `/…/requests` và trạng thái request vẫn
  đúng, không lộ dữ liệu workspace.
- Là **người vận hành VPS**, tôi muốn có bước migration một lần, có query kiểm
  tra trước/sau, chạy được trên DB đang chạy và không mất dữ liệu.
- Là **reviewer**, tôi muốn mỗi conflict ngữ nghĩa có ghi chú quyết định và test
  chứng minh cả hai phía cùng tồn tại.

## 3. Actors and roles

| Actor | Trách nhiệm |
|---|---|
| Maintainer của fork | chạy sync, resolve conflict, chịu trách nhiệm nội dung merge |
| Người dùng staff | dùng board/backlog/calendar, intake queue, custom fields, dashboard |
| Guest (`role = guest`) | gửi/theo dõi intake request qua guest portal |
| Instance admin | quản lý instance roles/settings/webhooks (fork) |
| Người vận hành VPS | backup, lùi cursor, deploy image, xác minh migration |
| Reviewer / CI | `fork-ci.yml` (check + 4 shard integration), `ocr` delegate mode |

## 4. Business rules

| ID | Rule |
|---|---|
| BR-01 | Không được mất bất kỳ tính năng nào của fork: key i18n, route, component, bảng/cột migration, workflow của fork phải còn. |
| BR-02 | Merge thuần: giữ lịch sử hai phía. Không squash, không rebase, không `-X ours`/`-X theirs`. |
| BR-03 | Drizzle áp migration theo `when > max(created_at)` trong `drizzle.__drizzle_migrations`, không theo số thứ tự (`drizzle-orm@0.45.4`, `pg-core/dialect.cjs:59-70`). Timestamp là hợp đồng. |
| BR-04 | Không sửa file migration của upstream (0079–0081). Mọi thay đổi SQL chỉ nằm trong migration của fork, để lần sync sau không phải sửa lại. |
| BR-05 | Hạ tầng CI của fork do fork quyết định: `fork-ci.yml` chỉ chạy `pull_request` + `workflow_dispatch`, runner GitHub-hosted, `ci.yml` chỉ push `main` + `paths-ignore`; **không** adopt `develop` trigger hay runner `blacksmith` của upstream. |
| BR-06 | Không nâng version dependency nào ngoài những gì merge mang theo (Better Auth 1.7.29, actions bumps là phần của merge, không nâng thêm). |
| BR-07 | Một PR duy nhất: commit thường theo lớp (C1–Cn) trên `sync/upstream-2026-12`, cộng **một** merge commit `--no-ff` do **người dùng** thực hiện sau G4. Agent không merge, không tạo/mark ready PR. |
| BR-08 | Commit chỉ sau khi phase được duyệt (tactus S5). |
| BR-09 | Mobile: merge code upstream, gate chỉ cần build; không test UI mobile, không thêm gate riêng. |
| BR-10 | Gate G4 = Fork CI xanh + migration proof trên DB dựng lại từ `main`; UAT e2e thật do người dùng chạy sau khi merge. |
| BR-11 | Conflict ngữ nghĩa phải có regression test khẳng định cả hai phía cùng tồn tại (user chốt 2026-12-14). |
| BR-12 | `upstream/develop` không nằm trong phạm vi lần này; ghi thành backlog cho lần sync sau. |

## 5. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Áp nội dung `upstream/main` (`227bb5a7e`) lên branch `sync/upstream-2026-12` theo lớp (drizzle artifact → packages/infra → API → web → semantic → CI fixes) bằng commit thường. Merge commit `--no-ff` do người dùng thực hiện sau G4. | Must |
| FR-02 | Sau merge, các fix upstream có mặt và build được: mention trong description, slash menu đúng chỗ, bỏ blur SheetPopup, board/calendar guard, bulk backlog, task date range, reorder lớn, edit column, creator attribution GitHub/GitLab/Gitea, comment author + task history trong transaction, workspace notice, shutdown drain, import retry, private mobile media/editor state, Helm pod labels/volumes, Danish + zh-CN strings, Better Auth 1.7.29. | Must |
| FR-03 | Sau merge, tính năng fork còn nguyên và hoạt động: intake portal (staff `/…/requests` + guest portal), Telegram intake notification, dashboard overview, project + workspace custom fields (description, label metadata, display label, tạo project kèm value), archive/restore project, include-archived, instance admin (roles/settings/webhooks), plugin host + plugin telegram, scheduled job occurrence, durable label deletion, CLI, UAT stack, `fork-ci`/`fork-images`/`uat-image`, `vi-VN` locale. | Must |
| FR-04 | 13 file conflict được resolve tường minh, không để marker, gồm 6 conflict ngữ nghĩa: `ci.yml`, `activity/index.ts`, `notification-preferences/delivery-copy.ts`, `task/controllers/create-task.ts`, `ws/index.ts`, `use-user-websocket.ts`; 4 file drizzle (`meta/0079..0081_snapshot.json`, `_journal.json`); 2 locale (`es-ES`, `zh-CN`); `tests/api-integration/helpers/database.ts`. Mỗi quyết định ghi trong `execution/pNN.md`. | Must |
| FR-05 | `create-task`: activity `created` của upstream được ghi **trong** transaction, đồng thời hook `withinTransaction` của fork (intake attach) vẫn chạy trong cùng transaction; không sinh activity trùng; `attach-intake-task` vẫn ghi `intake_activity` cùng transaction. | Must |
| FR-06 | `ws/index.ts`: giữ tối ưu authorization/batch của fork (permission map, api key, archived workspace, instance admin) **và** nhận refactor `ProjectConnection`/`Set` của upstream; broadcast `project-field`/`intake` của fork không bị rơi; có test realtime cho cả hai. | Must |
| FR-07 | Notification delivery: giữ `formatReminderLeadTime` của upstream (kể cả `minutes = 0` → `contentSoon`) **và** nhãn intake status/guest reply của fork trong cùng một hàm copy. | Must |
| FR-08 | `use-user-websocket`: giữ `resetQueries` + invalidate labels của upstream **và** invalidate `projects`/`assigned-tasks` khi `WORKSPACE_PROJECTS_CHANGED` của fork; có test. | Must |
| FR-09 | Migration: 3 migration upstream `0079–0081` giữ nguyên byte-for-byte; 3 migration của fork giữ nguyên ngữ nghĩa SQL và trở thành idempotent (`IF NOT EXISTS`); journal xếp theo `when` tăng dần với `idx` liên tục; snapshot đánh lại số khớp journal; `db:generate` chạy hai lần không sinh file mới. | Must |
| FR-10 | Migration chạy được ở cả 3 trạng thái DB: DB mới tinh, DB đã cài từ fork (`cursor = 1797221392383`), DB theo nhánh maintenance upstream. Không trạng thái nào để migration upstream bị bỏ qua im lặng. | Must |
| FR-11 | Runbook VPS: có query đọc `count(*)`/`max(created_at)` trước và sau, câu SQL lùi cursor một lần, lệnh deploy, và danh sách object phải xuất hiện sau migrate (index `workspace_role_workspace_id_role_uidx`, cột `apikey.rate_limit_window_start`, bảng plugin/label/tangled, bảng intake/custom field của fork). | Must |
| FR-12 | i18n: `en-US.json` là nguồn; mọi locale giữ **cả** key upstream và key fork; `es-ES`/`zh-CN` nhận bản dịch của upstream, không bị revert về tiếng Anh; `pnpm i18n:check` pass. | Must |
| FR-13 | `apps/docs/openapi.json` được regenerate và commit; `pnpm openapi:check` pass. `apps/web/src/routeTree.gen.ts` regenerate, không merge tay. | Must |
| FR-14 | Regression test mới cho 5 conflict ngữ nghĩa (create-task/intake, activity, ws/project-field, delivery-copy, user-websocket), chạy trong test suite của package tương ứng. | Must |
| FR-15 | Lịch sử task chỉ có **một nguồn ghi**: upstream đã xoá 7 subscriber activity (`task.created/moved/status_changed/priority_changed/unassigned/assignee_changed/due_date_changed`) khỏi `activity/index.ts` và ghi trong transaction; merge phải theo upstream, xoá workaround `data.type ?? "status_changed"`, không để lại subscriber gây activity trùng, đồng thời giữ hành vi fork (`currentUserId` cho guest/actor, `intake_activity`) và cập nhật call `updateComment`/`deleteComment` theo chữ ký có `workspaceId`. | Must |
| FR-16 | Mọi gate nặng chạy trên GitHub Actions qua `fork-ci.yml` của `origin` (PR draft): job `check` (lint, `i18n:check`, `openapi:check`, typecheck, build) + 4 shard `integration`. Local chỉ chạy check scoped. | Must |

## 6. Non-functional requirements

- **Không mất dữ liệu:** DB đã cài từ fork phải upgrade được, không drop bảng/cột
  của fork hoặc upstream; dedupe `workspace_role` của upstream `0079` không được
  làm mất role mới nhất của fork.
- **Không im lặng:** nếu migration upstream bị bỏ qua, phải phát hiện được bằng
  query trong runbook, không dựa vào log sạch.
- **Idempotent:** migration của fork chạy lại được trên DB đã có bảng/cột (điều
  kiện để cursor rollback an toàn).
- **Tương thích:** không đổi URL, không đổi shape preference đã lưu, không đổi
  public contract ngoài những gì upstream đã release.
- **Accessibility:** không màn hình mới; không làm giảm a11y ở các màn hình bị
  resolve conflict (mention, slash menu, board, intake).
- **Hiệu năng:** không thêm query N+1 vào board/list; giữ các fix hiệu năng của
  cả hai phía (batch authorization của fork, guard board của upstream).
- **Tài nguyên:** WSL ~11 GB; typecheck web toàn bộ, integration, build, docker,
  e2e chạy trên CI. Local chỉ scoped (và chỉ khi `free -m` còn ≥ 2 GB trống).
- **Truy vết:** mỗi quyết định resolve conflict ghi trong `execution/pNN.md`;
  báo cáo cuối trong `review/final-acceptance-report.md`.

## 7. Edge cases

| ID | Case | Xử lý mong đợi |
|---|---|---|
| EC-01 | DB mới tinh | toàn bộ journal chạy sạch theo thứ tự `when`, không cần bước tay |
| EC-02 | DB đã cài từ fork (`cursor = 1797221392383`) | lùi cursor theo runbook rồi migrate: 3 migration upstream chạy, migration fork chạy lại idempotent |
| EC-03 | DB theo maintenance 2.53 (đã có reconcile 0081) | không chạy lại phần đã áp; guard trong `0080`/`0081` giữ nguyên |
| EC-04 | DB cũ từng bỏ `0075–0077` | `0080_reconcile_tangled_maintenance` xử lý; verify bảng plugin/tangled tồn tại |
| EC-05 | Merge bị dừng giữa đường | abort/resume được; commit đã duyệt không mất; fix phải áp **sau** `wf start` (bài học P6/P8 lần trước) |
| EC-06 | `pnpm install --frozen-lockfile` với lockfile merge fail | dừng, báo user; không nâng version (BR-06) |
| EC-07 | i18n check fail do trùng/thiếu key | sửa theo `en-US.json`, không bịa bản dịch |
| EC-08 | `openapi.json` lệch generator | regenerate bằng script của repo, commit trong phase |
| EC-09 | Database test server không có | migration proof chạy trên Docker `kaneo-dev-pg`/CI; không skip im lặng |
| EC-10 | Upstream xoá 7 subscriber activity, chuyển ghi trong transaction | nhận theo upstream; kiểm activity của guest/actor fork và `intake_activity`; không để subscriber sót gây row trùng (FR-15) |
| EC-11 | File untracked có sẵn từ trước | không xoá, không đưa vào phase scope |
| EC-12 | Upstream xoá file mà fork đang dùng | kiểm từng file; nếu có, xử lý trong phase tương ứng và ghi lại |
| EC-13 | PR chỉ đổi docs | `fork-ci` skip theo `paths-ignore`; không tính là gate xanh cho code |

## 8. Acceptance criteria

| ID | Verifiable criterion | Linked FR |
|---|---|---|
| AC-01 | `git log --merges -1` sau khi người dùng merge có parent thứ hai = `227bb5a7e`; trước G4: `git log --format=%P -1 <merge>` không do agent tạo. | FR-01 |
| AC-02 | `git diff --name-only 654267a92..HEAD` phủ đủ 644 path upstream đổi; với mỗi path upstream: `git diff --quiet upstream/main HEAD -- <path>` chỉ khác ở 13 file conflict + artifact fork sở hữu (liệt kê trong `execution/`). Không path upstream nào bị bỏ quên. | FR-02, BR-01 |
| AC-03 | `git diff --stat main...HEAD` không xoá file thuộc `apps/api/src/intake`, `apps/api/src/project-field`, `apps/api/src/custom-field`, `apps/api/src/instance*`, `apps/web/src/components/{intake,dashboard,custom-fields,project-fields,instance}`, `.github/workflows/fork-*.yml`, `uat-image.yml`. | FR-03 |
| AC-04 | `grep -rn '<<<<<<<\|>>>>>>>' apps packages tests i18n .github` rỗng. | FR-04 |
| AC-05 | `pnpm --filter @kaneo/api test` (scoped file mới) pass; integration test `attach-intake-task` pass trên CI: đúng 1 activity `created` + 1 `intake_activity` `task_linked`. | FR-05, FR-14 |
| AC-06 | Test `project-field-realtime` + `ws broadcast authorization` pass trên CI; broadcast cho project-field vẫn gửi khi role có quyền và bị chặn khi không. | FR-06 |
| AC-07 | Test reminder lead time: `0 → contentSoon`, `1440 → 1 day`, và intake `status` vẫn dịch theo bundle; `notification-text` test pass. | FR-07 |
| AC-08 | Test `use-user-websocket`: `WORKSPACE_LABELS_UPDATED` gọi `resetQueries` + `invalidateQueries`; `WORKSPACE_PROJECTS_CHANGED` invalidate `projects` và `assigned-tasks`. | FR-08 |
| AC-09 | `apps/api/drizzle/meta/_journal.json` có `idx` 0..N liên tục, `when` tăng dần; 3 file `0079_unique_workspace_roles.sql`, `0080_reconcile_tangled_maintenance.sql`, `0081_reconcile_253_maintenance.sql` byte-identical với `upstream/main`. | FR-09 |
| AC-10 | Trên DB dựng từ dump `main`: `pnpm --filter @kaneo/api db:migrate` exit 0; `\d workspace_role` có unique index; `apikey.rate_limit_window_start` tồn tại; `0079` fork chạy lần hai không lỗi. | FR-09, FR-10 |
| AC-11 | Trên DB giả lập fork (`cursor = 1797221392383`): runbook lùi cursor → migrate exit 0, `select count(*), max(created_at)` khớp kỳ vọng; verify đủ object upstream + bảng fork. | FR-10, FR-11 |
| AC-12 | `pnpm i18n:check` pass; `es-ES.json`/`zh-CN.json` chứa bản dịch upstream (`serverUrlHint`, `sessionRevoked`, …) và key fork (`intake`, `workspaceProjectFields`); `vi-VN.json` còn key fork. | FR-12 |
| AC-13 | `pnpm openapi:check` pass; `apps/docs/openapi.json` nằm trong PR diff; `routeTree.gen.ts` không marker conflict và route khớp file trong `apps/web/src/routes`. | FR-13 |
| AC-14 | `gh run list --workflow=fork-ci.yml --branch sync/upstream-2026-12 --limit 1` + `gh run view <id> --json jobs`: `check` và 4 shard `integration` đều `success`. | FR-16 |
| AC-15 | Runbook VPS trong feature có query check trước/sau + SQL cursor + danh sách object phải có; người dùng chạy được trên DB đang chạy (ghi nhận ở G4 là việc sau merge). | FR-11 |
| AC-16 | `grep -n 'subscribeToEvent' apps/api/src/activity/index.ts` rỗng (theo upstream); test tạo task / đổi status / move chỉ sinh **đúng một** activity row; `updateComment`/`deleteComment` truyền `workspaceId` và pass test của upstream. | FR-15 |
| AC-17 | Mobile: `pnpm --filter @kaneo/mobile typecheck`/build pass trong job `check` (nếu workflow build mobile) hoặc ghi rõ không có gate mobile; không test UI. | FR-02, BR-09 |

## 9. Out of scope

- Sync `upstream/develop` (backlog cho lần sau, BR-12).
- Port fix của fork ngược lên upstream; tạo issue/PR cho upstream.
- Thiết kế lại UI/UX, đổi design system, đổi theme.
- Test UI mobile, thêm gate browserstack/android.
- Deploy VPS, tạo release/tag, build image production; người vận hành làm theo runbook.
- Nâng dependency ngoài merge; đổi runner CI của fork.
- Sửa các file untracked có sẵn.
- Dọn nợ kỹ thuật không liên quan tới sync (trừ FR-15).

## 10. Open questions

(không còn — đã chốt với user 2026-12-14: profile `standard`; upstream đích
`upstream/main`; cách merge O2; mobile merge code + gate build only; gate G4 =
CI + migration proof; thêm regression test cho 5 conflict ngữ nghĩa)

## 11. Change history

| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-14 | Bản đầu cho sync 2026-12, dựa trên dry-run merge `upstream/main@227bb5a7e` vào `main@a1e91cd78` | — |
