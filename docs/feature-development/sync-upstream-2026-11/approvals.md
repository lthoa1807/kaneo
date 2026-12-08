# Approvals: sync-upstream-2026-11

> Decisions of the human (the user) are recorded here. Two ways to record one:
> 1. The user ticks the box in an editor: change `[ ]` to `[x]`, write your name after `by:` and the date after `date:`.
> 2. The user approves in chat (or by clicking Approve in Plannotator) and the agent records it with
>    `wf record <ID> --by "<user name>" --via chat --quote "<the user's own words>"`.
> The agent may record a decision ONLY after the user has explicitly said it in this conversation. The agent must never decide for the user.
> New items are added at the bottom. Run `wf status` to see what is waiting.


## G1 · Requirements approval
Review: requirement-spec.md (review sheet: review/gate-G1.md)
- [x] **APPROVE G1** | by: HOALT | date: 2026-12-03 | via: chat | quote: "approve G1" <!-- gate:G1 -->

## G3 · Implementation plan approval
Review: implementation-plan.md (review sheet: review/gate-G3.md)
- [x] **APPROVE G3** | by: HOALT | date: 2026-12-03 | via: plannotator | quote: "Approve" <!-- gate:G3 -->

## G4 · Final acceptance
Review: review/final-acceptance-report.md (review sheet: review/gate-G4.md)
- [x] **APPROVE G4** | by: HOALT | date: 2026-12-08 | via: chat | quote: "approve G4" <!-- gate:G4 -->

## P1 · Artifacts and DB dossier · blocked (Người dùng sửa cách verify: repo origin có CI fork riêng (fork-ci.yml: jobs 'check' + 'integration'), không dùng ci.yml/ci-result của upstream như spec v2 và plan v1 giả định)
- [x] **UNBLOCK P1** (the problem is resolved; put instructions in notes) | by: HOALT | date: 2026-12-03 | via: plannotator | quote: "ok" | notes: ________ <!-- gate:P1.unblock.1 -->

## P1 · Artifacts and DB dossier · authorization (attempt 1)
Scope: i18n/**, apps/api/drizzle/**, apps/api/src/database/**, apps/web/src/routeTree.gen.ts
- [x] **AUTHORIZE the agent to start P1** | by: HOALT | date: 2026-12-03 | via: chat | quote: "P1.authorize.1" <!-- gate:P1.authorize.1 -->

## P1 · Artifacts and DB dossier · blocked (schema.ts (P1) import type '../plugins/tangled/outcome-types' — file thuộc P2 scope nên P1 không tự tạo được, api typecheck đỏ 1 lỗi TS2307. Cần người dùng chọn: mở rộng scope P1 thêm đúng file đó, hay chấp nhận defer typecheck sang P2)
- [x] **UNBLOCK P1** (the problem is resolved; put instructions in notes) | by: HOALT | date: 2026-12-03 | via: chat | quote: "thực hiện hướng A" | notes: ________ <!-- gate:P1.unblock.2 -->

## P1 · Artifacts and DB dossier · review round 1
Report: execution/p01.md · diff: review/p01-diff.md · code review: review/p01-review.md
- [x] **APPROVE P1** | by: HOALT | date: 2026-12-03 | via: chat | quote: "P1.review.1.approve" <!-- gate:P1.review.1.approve -->
- [ ] **REQUEST CHANGES on P1** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P1.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P1** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-03 | via: chat | quote: "commit xong nên stop" <!-- gate:P1.review.1.commit -->

## P2 · API surface · authorization (attempt 1)
Scope: apps/api/src/**, apps/api/package.json
- [x] **AUTHORIZE the agent to start P2** | by: HOALT | date: 2026-12-03 | via: chat | quote: "P2.authorize.1" <!-- gate:P2.authorize.1 -->

## P2 · API surface · blocked (P2 gate (api typecheck) impossible before P3: 45/45 lỗi còn lại đều do 2 workspace package chưa có trong worktree (@kaneo/plugin-sdk, @kaneo/plugin-loader — thuộc P3 scope packages/**), cộng 1 lỗi type của @kaneo/mcp. apps/api/package.json đã = upstream và khai báo cả 2. Cần người dùng chọn: reorder (làm packages của P3 trước, cần sửa dependency trong state.json) hay chấp nhận P2 đỏ và đặt gate typecheck api ở P3)
- [x] **UNBLOCK P2** (the problem is resolved; put instructions in notes) | by: HOALT | date: 2026-12-03 | via: chat | quote: "chấp nhận P2 đỏ, gate sang P3 — đề xuất)" | notes: ________ <!-- gate:P2.unblock.1 -->

## P2 · API surface · review round 1
Report: execution/p02.md · diff: review/p02-diff.md · code review: review/p02-review.md
- [ ] **APPROVE P2** | by: ________ | date: ____-__-__ <!-- gate:P2.review.1.approve -->
- [x] **REQUEST CHANGES on P2** (write what to change in notes) | by: HOALT | date: 2026-12-03 | via: chat | quote: "P2.review.1.changes" | notes: a) chap nhan P2 do 45 loi, gate typecheck api chuyen sang P3; b) dong y sua plan v4: buoc checkout cua P2/P3 thanh checkout + restore comm -23 fork-owned; c) M2 (packages/mcp ToolRegistrar.annotations) thanh task P3; d) H1 (gop integrations/schema.ts vao event-schemas.ts) thanh task P5 <!-- gate:P2.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P2** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P2.review.1.commit -->

## P2 · API surface · authorization (attempt 2)
Scope: apps/api/src/**, apps/api/package.json
- [x] **AUTHORIZE the agent to start P2** | by: HOALT | date: 2026-12-03 | via: chat | quote: "P2.authorize.2" <!-- gate:P2.authorize.2 -->

## P2 · API surface · review round 2
Report: execution/p02.md · diff: review/p02-diff.md · code review: review/p02-review.md
- [x] **APPROVE P2** | by: HOALT | date: 2026-12-03 | via: chat | quote: "thực hiện theo khuyến nghị" <!-- gate:P2.review.2.approve -->
- [ ] **REQUEST CHANGES on P2** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P2.review.2.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P2** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-03 | via: chat | quote: "thực hiện theo khuyến nghị" <!-- gate:P2.review.2.commit -->

## P2 · API surface · blocked (P2 commit bat kha thi: pre-commit hook chay pnpm install (verifyDepsBeforeRun), ma apps/api/package.json khai bao 3 workspace dep chua ton tai: @kaneo/gantt, @kaneo/plugin-loader, @kaneo/plugin-sdk (deu thuoc P3 scope: plugins/**, packages/**). pnpm-workspace.yaml hien chi glob packages/** va apps/**, thieu plugins/** -> plugins/gantt cua upstream khong duoc coi la workspace package. Khong the bo dep: plugin-sdk/plugin-loader duoc import boi code (22 loi missing-module), gantt thi 0 import nhung 2 cai kia thi khong. Trong khi do wf start P3 doi P2 phai committed -> deadlock. Da fix format state.json truoc khi thu commit. Can nguoi dung: sua state.json bo dependency P3.depends_on de dao thu tu P3 truoc P2)
- [x] **UNBLOCK P2** (the problem is resolved; put instructions in notes) | by: HOALT | date: 2026-12-03 | via: chat | quote: "P3.depends_on = []" | notes: Nguoi dung da sua state.json: P3.depends_on = [] -  pha vo deadlock P2-commit vs P3-dependency <!-- gate:P2.unblock.2 -->

## P2 · API surface · blocked (DEFERRED pending P3: P2 code xong + approved + review.2.approve, nhung khong commit duoc vi pre-commit pnpm install can 3 workspace package cua P3 (@kaneo/gantt, @kaneo/plugin-loader, @kaneo/plugin-sdk). Unblock.2 la premature: no chi giai quyet dependency DECLARED cua P3, khong giai quyet commit blocker cua P2. wf eligible() khong dien dat duoc 'P2 xong nhung khong the commit' -> dat P2 = BLOCKED la dung nghia deferred. Thu tu thuc thi: P3 (packages+plugins+glob) -> commit P3 (xanh) -> unblock P2 -> commit P2)
- [ ] **UNBLOCK P2** (the problem is resolved; put instructions in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P2.unblock.3 -->

## P2 · API surface · authorization (attempt 3)
Scope: apps/api/src/**, apps/api/package.json
- [ ] **AUTHORIZE the agent to start P2** | by: ________ | date: ____-__-__ <!-- gate:P2.authorize.3 -->

## P3 · Packages, plugin system, infra, tests · authorization (attempt 1)
Scope: packages/**, plugins/**, examples/**, catalog/**, tests/**, apps/mobile/**, apps/site/**, apps/docs/**, .github/**, scripts/**, deploy/**, charts/**, Dockerfile.kaneo, compose.yml, package.json, pnpm-lock.yaml, pnpm-workspace.yaml, README.md, CONTRIBUTING.md, ENVIRONMENT_SETUP.md, .trufflehog-exclude
- [x] **AUTHORIZE the agent to start P3** | by: HOALT | date: 2026-12-03 | via: chat | quote: "already run" <!-- gate:P3.authorize.1 -->

## P3 · Packages, plugin system, infra, tests · blocked (pnpm install --frozen-lockfile fail: chi 1 file manifest khac upstream la apps/web/package.json (P4 scope) — no khai @kaneo/plugin-sdk@workspace:* va better-auth 1.7.14 trong khi lockfile upstream (P3 scope) la 1.7.27 khong co plugin-sdk cho apps/web. Lockfile la workspace-wide nen 1 manifest lech lam fail toan bo install -> chan AC-06 (api typecheck) cua P3. Da kiem: 249 file fork-owned restore xong, 0 de oan, plugins/** + examples/** da co trong pnpm-workspace.yaml cua upstream (task 'them plugins/**' khong can lam), ToolRegistrar.annotations da co san trong packages/mcp/src/tools/register.ts:18 (M2 khong can sua), patches/better-auth@1.7.27.patch da lay. Can nguoi dung chon: (1) mo rong scope P3 them dung apps/web/package.json, hay (2) chuyen gate AC-06 sang P4)
- [x] **UNBLOCK P3** (the problem is resolved; put instructions in notes) | by: HOALT | date: 2026-12-03 | via: chat | quote: "already run" | notes: Khong can sua state.json: pnpm install --filter @kaneo/api... pass (exit 0) nen apps/web/package.json (P4 scope) khong chan P3; AC-06 xanh trong P3 <!-- gate:P3.unblock.1 -->

## P3 · Packages, plugin system, infra, tests · review round 1
Report: execution/p03.md · diff: review/p03-diff.md · code review: review/p03-review.md
- [x] **APPROVE P3** | by: HOALT | date: 2026-12-03 | via: chat | quote: "aprrove" <!-- gate:P3.review.1.approve -->
- [ ] **REQUEST CHANGES on P3** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P3.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P3** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-03 | via: chat | quote: "aprrove" <!-- gate:P3.review.1.commit -->

## P4 · Web · authorization (attempt 1)
Scope: apps/web/**, apps/web/package.json
- [x] **AUTHORIZE the agent to start P4** | by: HOALT | date: 2026-12-03 | via: chat | quote: "yes" <!-- gate:P4.authorize.1 -->

## P4 · Web · review round 1
Report: execution/p04.md · diff: review/p04-diff.md · code review: review/p04-review.md
- [x] **APPROVE P4** | by: HOALT | date: 2026-12-03 | via: chat | quote: "Mở docs/feature-development/sync-upstream-2026-11/approvals.md → P4 round 1 → approve + allow commit." <!-- gate:P4.review.1.approve -->
- [ ] **REQUEST CHANGES on P4** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P4.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P4** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-03 | via: chat | quote: "Mở docs/feature-development/sync-upstream-2026-11/approvals.md → P4 round 1 → approve + allow commit." <!-- gate:P4.review.1.commit -->

## P5 · Semantic, OpenAPI, final gates · authorization (attempt 1)
Scope: apps/api/src/task/controllers/create-task.ts, apps/api/src/intake/controllers/attach-intake-task.ts, apps/api/src/project/controllers/move-project.ts, apps/api/src/integrations/**, apps/api/src/telegram-integration/schema.ts, apps/web/src/components/project/views/**, apps/web/src/components/common/project-layout.tsx, apps/web/src/components/nav-main.tsx, apps/web/src/hooks/use-user-websocket.ts, apps/web/src/store/**, apps/web/src/routeTree.gen.ts, apps/docs/openapi.json
- [x] **AUTHORIZE the agent to start P5** | by: HOALT | date: 2026-12-03 | via: chat | quote: "yes" <!-- gate:P5.authorize.1 -->

## P5 · Semantic, OpenAPI, final gates · review round 1
Report: execution/p05.md · diff: review/p05-diff.md · code review: review/p05-review.md
- [x] **APPROVE P5** | by: HOALT | date: 2026-12-03 | via: chat | quote: "approve" <!-- gate:P5.review.1.approve -->
- [ ] **REQUEST CHANGES on P5** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P5.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P5** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-03 | via: chat | quote: "approve" <!-- gate:P5.review.1.commit -->

## P6 · CI fixes · authorization (attempt 1)
Scope: apps/api/src/index.ts, apps/api/src/utils/workspace-access-middleware.ts, apps/web/src/components/nav-main.tsx, apps/web/src/components/project/views/**
- [x] **AUTHORIZE the agent to start P6** | by: HOALT | date: 2026-12-03 | via: chat | quote: "duyệt v5" <!-- gate:P6.authorize.1 -->

## P6 · CI fixes · review round 1
Report: execution/p06.md · diff: review/p06-diff.md · code review: review/p06-review.md
- [ ] **APPROVE P6** | by: ________ | date: ____-__-__ <!-- gate:P6.review.1.approve -->
- [ ] **REQUEST CHANGES on P6** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P6.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P6** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P6.review.1.commit -->

## P6 · CI fixes · review round 2
Report: execution/p06.md · diff: review/p06-diff.md · code review: review/p06-review.md
- [x] **APPROVE P6** | by: HOALT | date: 2026-12-03 | via: chat | quote: "approve P6" <!-- gate:P6.review.2.approve -->
- [ ] **REQUEST CHANGES on P6** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P6.review.2.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P6** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-03 | via: chat | quote: "approve P6" <!-- gate:P6.review.2.commit -->

## P7 · Post-merge harden · authorization (attempt 1)
Scope: apps/api/src/utils/workspace-access-middleware.ts, apps/api/src/activity/index.ts
- [x] **AUTHORIZE the agent to start P7** | by: HOALT | date: 2026-12-03 | via: chat | quote: "duyệt v6" <!-- gate:P7.authorize.1 -->

## P7 · Post-merge harden · review round 1
Report: execution/p07.md · diff: review/p07-diff.md · code review: review/p07-review.md
- [ ] **APPROVE P7** | by: ________ | date: ____-__-__ <!-- gate:P7.review.1.approve -->
- [ ] **REQUEST CHANGES on P7** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P7.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P7** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P7.review.1.commit -->

## P7 · Post-merge harden · review round 2
Report: execution/p07.md · diff: review/p07-diff.md · code review: review/p07-review.md
- [x] **APPROVE P7** | by: HOALT | date: 2026-12-03 | via: chat | quote: "approvals.md → P7" <!-- gate:P7.review.2.approve -->
- [ ] **REQUEST CHANGES on P7** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P7.review.2.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P7** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-03 | via: chat | quote: "approvals.md → P7" <!-- gate:P7.review.2.commit -->

## P8 · Integration leftovers · authorization (attempt 1)
Scope: apps/api/src/project/index.ts, tests/api-integration/session-lock-budget.test.ts
- [x] **AUTHORIZE the agent to start P8** | by: HOALT | date: 2026-12-04 | via: chat | quote: "duyệt P8" <!-- gate:P8.authorize.1 -->

## P8 · Integration leftovers · review round 1
Report: execution/p08.md · diff: review/p08-diff.md · code review: review/p08-review.md
- [ ] **APPROVE P8** | by: ________ | date: ____-__-__ <!-- gate:P8.review.1.approve -->
- [ ] **REQUEST CHANGES on P8** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P8.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P8** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P8.review.1.commit -->

## P8 · Integration leftovers · review round 2
Report: execution/p08.md · diff: review/p08-diff.md · code review: review/p08-review.md
- [x] **APPROVE P8** | by: HOALT | date: 2026-12-04 | via: chat | quote: "approve P8 round 2" <!-- gate:P8.review.2.approve -->
- [ ] **REQUEST CHANGES on P8** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P8.review.2.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P8** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-04 | via: chat | quote: "approve P8 round 2" <!-- gate:P8.review.2.commit -->

## P9 · Board payload and realtime · authorization (attempt 1)
Scope: apps/api/src/task/controllers/get-tasks.ts, apps/api/src/ws/index.ts
- [x] **AUTHORIZE the agent to start P9** | by: HOALT | date: 2026-12-04 | via: chat | quote: "duyệt P9" <!-- gate:P9.authorize.1 -->

## P9 · Board payload and realtime · review round 1
Report: execution/p09.md · diff: review/p09-diff.md · code review: review/p09-review.md
- [ ] **APPROVE P9** | by: ________ | date: ____-__-__ <!-- gate:P9.review.1.approve -->
- [ ] **REQUEST CHANGES on P9** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P9.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P9** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P9.review.1.commit -->

## P9 · Board payload and realtime · review round 2
Report: execution/p09.md · diff: review/p09-diff.md · code review: review/p09-review.md
- [x] **APPROVE P9** | by: HOALT | date: 2026-12-04 <!-- gate:P9.review.2.approve -->
- [ ] **REQUEST CHANGES on P9** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P9.review.2.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P9** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-04 <!-- gate:P9.review.2.commit -->
