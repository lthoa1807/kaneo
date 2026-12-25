# Requirement Specification: sync-upstream-2026-12-25

Version: 1 | Status: DRAFT

## 1. Goal and context

Fork `lthoa1807/kaneo` (`main` = `af582e7a8`, 2026-12-25) đứng sau
`usekaneo/kaneo` (`upstream/main` = `f1dd9c3cd`, 2026-12-25) **168 commit**
(139 non-merge, 372 file, +13940/-6294) kể từ merge-base `227bb5a7e` (mốc sync
`sync-upstream-2026-12`). Nội dung upstream chủ yếu:

- **Bảo mật / toàn vẹn dữ liệu**: rate limit API key + gia hạn MCP client,
  kiểm tra tham chiếu file trước khi xoá attachment, drain việc đang chạy khi
  shutdown (project updates, live updates, reminder), instance admin trong bulk
  update, chặn dueBefore/dueAfter không hợp lệ, siết tên custom role, không ghi
  token/email vào request log, nâng `hono` 4.13.26 (SECURITY), `better-auth`
  1.7.30, các bump dependency khác (minimatch, semver, glob, node-forge,
  dompurify, MongoDB advisory).
- **Board / task**: đồng bộ task giữa các client, giữ lựa chọn bulk khi xoá,
  archive/restore selection, reorder atomic, autosave theo project, subtask
  improvements, task context menus, sửa title (Enter/blur, giữ draft khi refetch),
  editor inline-code/backtick, mention trong description, dropdown/calendar
  localization, validate sửa ngày, giữ issue link khi move, restore issue + recover
  edit mới hơn, import dry-run + rate limit.
- **Storage / integration / mobile**: `S3_PRESIGNED_URL_ORIGIN` + presigned upload
  không gửi credential, Tangled integration, MCP `list_tasks` pagination, mobile
  xoá confirm trên iOS + private assets/signed uploads, CLI cô lập dev profile.
- **i18n**: uk-UA hoàn chỉnh, sửa ko-KR/tr-TR, khôi phục es-ES/zh-CN, overflow
  tiếng Đức.
- **CI / release**: test chạy song song, workflow release `main` +
  `maintenance/*`, feature request quay lại GitHub Issues, Renovate title lowercase.

Fork trong cùng khoảng chỉ thêm 3 commit gần nhất: plugin **effects**
contribution + **christmas theme pack** (#45–#47).

Dry-run merge `upstream/main` vào `HEAD` cho **9 file conflict**:

| File | Loại |
|---|---|
| `.github/workflows/ci.yml` | chính sách nhánh CI (fork: `main` + paths-ignore; upstream: thêm `maintenance/*`) |
| `apps/api/src/task/controllers/create-task.ts` | ngữ nghĩa: `intakeRequestId`/`withinTransaction` (fork) vs `parentTaskId`/`creationId` + transaction subtask (upstream) |
| `apps/web/src/hooks/use-custom-field-filters.test.tsx` | comment cleanup (fork) vs xoá comment (upstream) |
| `apps/web/src/hooks/use-user-websocket.ts` | ngữ nghĩa: `projectFieldKeys` (fork) vs `refreshParentIndicators` (upstream) |
| `i18n/ko-KR.json`, `i18n/tr-TR.json`, `i18n/uk-UA.json` | union key upstream (`serverUrl*`, `workspacePlugins`) + key fork |
| `pnpm-lock.yaml` | lockfile do bump dependency |
| `tests/api-integration/helpers/database.ts` | ngữ nghĩa: `retryOnDeadlock` + TRUNCATE (fork) vs reset DELETE + LOCK (upstream) |

Thêm **41 file hai phía cùng sửa** nhưng auto-merge được, vẫn phải đọc lại theo
lớp. Upstream **không có migration drizzle mới** trong đợt này.

Mục tiêu: nhận đủ fix và tính năng upstream, không mất bất kỳ tính năng fork,
resolve 9 conflict tường minh (3 conflict ngữ nghĩa có test chứng minh), và chứng
minh bằng gate của fork (`fork-ci.yml`).

## 2. User stories

- Là **maintainer của fork**, tôi muốn nhận fix bảo mật và bug fix của upstream
  theo từng lớp đọc được, để không phải bảo trì nhánh lệch ngày càng xa.
- Là **người dùng staff**, tôi muốn board, task, subtask, context menu, intake
  queue, custom fields, dashboard, mention, archive/restore hoạt động như trước
  sau sync.
- Là **guest**, tôi muốn guest portal `/…/requests` vẫn đúng, không lộ dữ liệu
  workspace.
- Là **người dùng plugin christmas**, tôi muốn effect/theme của fork vẫn chạy
  sau khi merge.
- Là **reviewer**, tôi muốn mỗi conflict ngữ nghĩa có ghi chú quyết định và test
  chứng minh cả hai phía cùng tồn tại.
- Là **người vận hành**, tôi muốn xác nhận đợt sync này không đổi schema DB và
  biết cần verify gì sau khi deploy.

## 3. Actors and roles

| Actor | Trách nhiệm |
|---|---|
| Maintainer của fork | chạy sync, resolve conflict, chịu trách nhiệm nội dung merge |
| Người dùng staff | board, task/subtask, intake queue, custom fields, dashboard |
| Guest (`role = guest`) | gửi/theo dõi intake request qua guest portal |
| Instance admin | instance roles/settings/webhooks (fork) |
| Người dùng CLI / MCP / mobile | client dùng chung API |
| Người vận hành VPS | deploy image, xác minh sau merge (schema không đổi) |
| Reviewer / CI | `fork-ci.yml` (check + 4 shard integration), `ocr` delegate mode |

## 4. Business rules

| ID | Rule |
|---|---|
| BR-01 | Không được mất tính năng nào của fork: key i18n, route, component, migration, plugin host + telegram + christmas effects, workflow fork phải còn. |
| BR-02 | Merge thuần: giữ lịch sử hai phía. Không squash, không rebase, không `-X ours`/`-X theirs`. |
| BR-03 | Vùng sở hữu của fork (intake, project-field, custom-field, instance, dashboard, plugin telegram/christmas, CLI, UAT stack, `fork-*.yml`, `uat-image.yml`) giữ nguyên hành vi; conflict resolve theo chính sách fork trừ khi requirement nói khác. |
| BR-04 | CI: giữ `fork-ci.yml` chạy `pull_request` + `workflow_dispatch`; `ci.yml` của fork giữ `main` + `paths-ignore`; không adopt trigger `maintenance/*` hay release workflow của upstream. |
| BR-05 | Dependency chỉ nhận đúng những gì merge mang theo (better-auth 1.7.30, hono 4.13.26, …); không nâng thêm ngoài merge. |
| BR-06 | Một PR duy nhất: commit thường theo lớp trên `sync/upstream-2026-12-25`, cộng **một** merge commit `--no-ff` do **người dùng** thực hiện sau G4. Agent không merge, không tạo/mark ready PR. |
| BR-07 | Commit chỉ sau khi phase được duyệt (tactus S5). |
| BR-08 | Mobile: merge code upstream, gate chỉ cần build; không test UI mobile. |
| BR-09 | Gate G4 = Fork CI xanh + xác nhận schema/drizzle không đổi; UAT e2e thật do người dùng chạy sau merge. |
| BR-10 | Conflict ngữ nghĩa phải có regression test khẳng định cả hai phía cùng tồn tại. |
| BR-11 | Upstream đợt này không có migration mới → không sửa `apps/api/drizzle`, không tạo migration. |
| BR-12 | Chỉ sync `upstream/main`; nhánh `maintenance/*` của upstream không nằm trong phạm vi (ghi backlog nếu còn). |

## 5. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Áp nội dung `upstream/main` (`f1dd9c3cd`) lên `sync/upstream-2026-12-25` theo lớp (packages/plugins/infra → API → web → semantic → CI/lock fix) bằng commit thường. Merge commit `--no-ff` do người dùng thực hiện sau G4. | Must |
| FR-02 | Sau merge, fix/tính năng upstream hoạt động: subtask, task context menu, sửa title Enter/blur + draft, inline code/backtick editor, mention trong description, board/task consistency khi drop/archive/bulk, date validation, attachment reference check, shutdown drain, API key rate limit + MCP renew, request-log scrub, S3 presigned origin, Tangled, MCP pagination, CLI dev isolation, mobile fixes, i18n uk/ko/tr/es/zh/de. | Must |
| FR-03 | Sau merge, tính năng fork còn nguyên: intake portal (staff + guest), Telegram intake notification, dashboard overview, workspace/project custom fields (metadata, display label, tạo project kèm value), archive/restore project, include-archived, instance admin, plugin host + plugin telegram, plugin effects + christmas theme pack, scheduled job occurrence, durable label deletion, CLI, UAT stack, `fork-ci`/`fork-images`/`uat-image`, `vi-VN` locale. | Must |
| FR-04 | 9 file conflict được resolve tường minh, không để marker: `.github/workflows/ci.yml`, `apps/api/src/task/controllers/create-task.ts`, `apps/web/src/hooks/use-custom-field-filters.test.tsx`, `apps/web/src/hooks/use-user-websocket.ts`, `i18n/{ko-KR,tr-TR,uk-UA}.json`, `pnpm-lock.yaml`, `tests/api-integration/helpers/database.ts`. Mỗi quyết định ghi trong `execution/pNN.md`. | Must |
| FR-05 | `create-task`: nhận `parentTaskId`/`creationId` + transaction subtask của upstream, đồng thời giữ `intakeRequestId` + hook `withinTransaction` của fork trong cùng transaction; đúng một activity `created`, `attach-intake-task` vẫn ghi `intake_activity`. | Must |
| FR-06 | `use-user-websocket`: giữ invalidate `projectFieldKeys` của fork và nhận `refreshParentIndicators` của upstream; cả hai chạy đúng khi event tương ứng. | Must |
| FR-07 | `pnpm-lock.yaml`: regenerate bằng `pnpm install` từ lock merge, không thêm dependency ngoài merge (BR-05); `pnpm install --frozen-lockfile` pass. | Must |
| FR-08 | `tests/api-integration/helpers/database.ts`: nhận cơ chế reset DELETE + LOCK nhanh của upstream nhưng giữ retry deadlock của fork; toàn bộ shard integration pass. | Must |
| FR-09 | i18n: `en-US.json` là nguồn; mọi locale giữ **cả** key upstream và key fork; `ko-KR`/`tr-TR`/`uk-UA` nhận bản dịch upstream, không revert về tiếng Anh; `pnpm i18n:check` pass. | Must |
| FR-10 | `apps/docs/openapi.json` regenerate và commit; `pnpm openapi:check` pass. `apps/web/src/routeTree.gen.ts` regenerate, không merge tay. | Must |
| FR-11 | Regression test mới cho 3 conflict ngữ nghĩa (create-task/intake+subtask, use-user-websocket, database reset helper), chạy trong suite tương ứng. | Must |
| FR-12 | Xác nhận `apps/api/drizzle` không đổi so với `HEAD` trước sync (không migration mới); ghi chú deploy không cần bước DB. | Must |
| FR-13 | Mọi gate nặng chạy trên GitHub Actions qua `fork-ci.yml` (PR draft): job `check` + 4 shard `integration`. Local chỉ chạy check scoped. | Must |

## 6. Non-functional requirements

- **Không mất dữ liệu:** schema không đổi; không xoá bảng/cột/file của fork;
  không làm rơi palette CSS, telegram intake event, plugin exports (bài học sync trước).
- **Không rò rỉ:** fix request-log scrub của upstream phải giữ nguyên; WebSocket
  authorization của fork vẫn chặn project-field/intake broadcast khi thiếu quyền.
- **Tương thích:** không đổi URL/public contract ngoài những gì upstream đã release;
  key preference/custom field đã lưu giữ nguyên shape.
- **Accessibility:** không màn hình mới của fork; không giảm a11y ở màn hình bị
  resolve conflict (task, board, mention, custom fields).
- **Hiệu năng:** nhận các fix hiệu năng của hai phía (test reset nhanh hơn, batch
  authorization của fork); không thêm query N+1 vào board/list.
- **Tài nguyên:** WSL ~11 GB; typecheck web toàn bộ, integration, build, docker,
  e2e chạy trên CI. Local chỉ scoped (và chỉ khi `free -m` còn ≥ 2 GB trống).
- **Truy vết:** mỗi quyết định resolve conflict ghi trong `execution/pNN.md`;
  báo cáo cuối trong `review/final-acceptance-report.md`.

## 7. Edge cases

| ID | Case | Xử lý mong đợi |
|---|---|---|
| EC-01 | Merge bị dừng giữa đường | abort/resume được; commit đã duyệt không mất; fix phải áp **sau** `wf start`. |
| EC-02 | `pnpm install --frozen-lockfile` với lockfile merge fail | dừng, báo user; không nâng version ngoài merge (BR-05). |
| EC-03 | i18n check fail do trùng/thiếu key | sửa theo `en-US.json`, không bịa bản dịch. |
| EC-04 | `openapi.json` lệch generator | regenerate bằng script của repo, commit trong phase. |
| EC-05 | Upstream xoá/đổi file mà fork đang dùng | kiểm từng file trong 41 file cùng sửa; xử lý trong phase tương ứng và ghi lại. |
| EC-06 | File untracked có sẵn từ trước | không xoá, không đưa vào phase scope. |
| EC-07 | Prisma/DB test server không có | integration chạy trên CI; local không skip im lặng. |
| EC-08 | Conflict `database.ts` làm test flaky/deadlock | giữ `retryOnDeadlock` + reset DELETE/LOCK; chạy shard integration trên CI để xác nhận. |
| EC-09 | Plugin christmas / effects bị upstream thay đổi plugin-sdk | giữ `packages/plugin-sdk` effects contribution; test `plugins/christmas` pass. |
| EC-10 | PR chỉ đổi docs | `fork-ci` skip theo `paths-ignore`; không tính là gate xanh cho code. |
| EC-11 | `ci.yml` conflict | giữ chính sách fork (`main` + paths-ignore), không thêm `maintenance/*`. |

## 8. Acceptance criteria

| ID | Verifiable criterion | Linked FR |
|---|---|---|
| AC-01 | Trước G4: commit trên branch tách lớp rõ ràng; sau khi người dùng merge: merge commit có parent thứ hai = `f1dd9c3cd`. | FR-01 |
| AC-02 | `git diff --name-only 227bb5a7e..HEAD` phủ đủ 372 path upstream đổi; mọi path upstream chỉ khác ở 9 file conflict + artifact fork sở hữu (liệt kê trong `execution/`). | FR-02, BR-01 |
| AC-03 | `git diff --stat main...HEAD` không xoá file thuộc vùng fork: `apps/api/src/{intake,project-field,custom-field,instance*}`, `apps/web/src/components/{intake,dashboard,custom-fields,project-fields,instance}`, `plugins/christmas`, `packages/plugin-sdk`, `.github/workflows/fork-*.yml`, `uat-image.yml`. | FR-03 |
| AC-04 | `grep -rn '<<<<<<<\|>>>>>>>' apps packages tests plugins i18n .github` rỗng. | FR-04 |
| AC-05 | Test `create-task` pass trên CI: task thường + subtask (`parentTaskId`) + intake (`intakeRequestId`) đều tạo đúng trong transaction, đúng một activity `created`, `attach-intake-task` ghi `intake_activity`. | FR-05, FR-11 |
| AC-06 | Test `use-user-websocket` pass: `PROJECT_FIELD*` event invalidate `projectFieldKeys`; event subtask/comment upstream gọi `refreshParentIndicators`. | FR-06, FR-11 |
| AC-07 | `pnpm install --frozen-lockfile` pass; dependency trong `package.json` chỉ đổi theo merge (better-auth 1.7.30, hono 4.13.26, …); không thêm package lạ. | FR-07, BR-05 |
| AC-08 | 4 shard integration trên CI pass với helper reset mới (có retry deadlock). | FR-08, FR-11 |
| AC-09 | `pnpm i18n:check` pass; `ko-KR`/`tr-TR`/`uk-UA` chứa key upstream (`serverUrlHint`, `workspacePlugins`) và key fork (`intake`, `workspaceProjectFields`, `christmas`); `vi-VN` còn key fork. | FR-09 |
| AC-10 | `pnpm openapi:check` pass; `apps/docs/openapi.json` nằm trong diff; `routeTree.gen.ts` không marker conflict và route khớp thư mục routes. | FR-10 |
| AC-11 | `git diff 227bb5a7e..HEAD -- apps/api/drizzle` rỗng; ghi chú deploy xác nhận không cần migration. | FR-12 |
| AC-12 | `gh run list --workflow=fork-ci.yml --branch sync/upstream-2026-12-25 --limit 1` + `gh run view <id> --json jobs`: `check` và 4 shard `integration` đều `success`. | FR-13 |
| AC-13 | Mobile typecheck/build pass trong job `check` (hoặc ghi rõ không có gate mobile). | FR-02, BR-08 |
| AC-14 | `plugins/christmas` test pass; `pnpm --filter @kaneo/plugin-sdk` (hoặc package tương ứng) test pass. | FR-03, EC-09 |

## 9. Out of scope

- Sync nhánh `maintenance/*` của upstream (BR-12).
- Port fix của fork ngược lên upstream; tạo issue/PR cho upstream.
- Thiết kế lại UI/UX, đổi design system, đổi theme.
- Test UI mobile, thêm gate browserstack/android.
- Deploy VPS, tạo release/tag, build image production; người vận hành làm theo runbook.
- Nâng dependency ngoài merge; đổi runner/trigger CI của fork.
- Sửa các file untracked có sẵn.
- Dọn nợ kỹ thuật không liên quan tới sync.

## 2b. Assumptions and interpretations

- "Sync local với upstream" được hiểu là mang `upstream/main` vào fork
  (`main` → branch `sync/upstream-2026-12-25`), giống hai lần sync 2026-11 và 2026-12,
  không phải đẩy code fork lên upstream.
- Fork giữ chính sách CI riêng và không adopt release workflow `maintenance/*`
  của upstream (user chốt 2026-12-25: "giữ CI của fork").
- Upstream không có migration drizzle đợt này nên không cần runbook cursor.

## 10. Open questions

(không còn — user chốt 2026-12-25: slug `sync-upstream-2026-12-25`; giữ CI của
fork (`main` + paths-ignore), không thêm `maintenance/*` vào `ci.yml`)

## 11. Change history

| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-25 | Bản đầu cho sync 2026-12b, dựa trên dry-run merge `upstream/main@f1dd9c3cd` vào `main@af582e7a8` | — |
