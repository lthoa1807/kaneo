# Approvals: sync-upstream-2026-12

> Decisions of the human (the user) are recorded here. Two ways to record one:
> 1. The user ticks the box in an editor: change `[ ]` to `[x]`, write your name after `by:` and the date after `date:`.
> 2. The user approves in chat (or by clicking Approve in Plannotator) and the agent records it with
>    `wf record <ID> --by "<user name>" --via chat --quote "<the user's own words>"`.
> The agent may record a decision ONLY after the user has explicitly said it in this conversation. The agent must never decide for the user.
> New items are added at the bottom. Run `wf status` to see what is waiting.


## G1 · Requirements approval
Review: requirement-spec.md (review sheet: review/gate-G1.md)
- [x] **APPROVE G1** | by: HOALT | date: 2026-12-14 | via: chat | quote: "Duyệt g1" <!-- gate:G1 -->

## G3 · Implementation plan approval
Review: implementation-plan.md (review sheet: review/gate-G3.md)
- [x] **APPROVE G3** | by: HOALT | date: 2026-12-14 | via: chat | quote: "duyệt G3 / Áp 1 7" <!-- gate:G3 -->

## G4 · Final acceptance
Review: review/final-acceptance-report.md (review sheet: review/gate-G4.md)
- [x] **APPROVE G4** | by: HOALT | date: 2026-12-14 | via: chat | quote: "APPROVE G4" <!-- gate:G4 -->

## P1 · Artifacts: drizzle dossier + locale union + runbook · authorization (attempt 1)
Scope: apps/api/drizzle/**, apps/api/src/database/**, i18n/**
- [x] **AUTHORIZE the agent to start P1** | by: HOALT | date: 2026-12-14 | via: chat | quote: "Start p1" <!-- gate:P1.authorize.1 -->

## P1 · Artifacts: drizzle dossier + locale union + runbook · review round 1
Report: execution/p01.md · diff: review/p01-diff.md · code review: review/p01-review.md
- [ ] **APPROVE P1** | by: ________ | date: ____-__-__ <!-- gate:P1.review.1.approve -->
- [x] **REQUEST CHANGES on P1** (write what to change in notes) | by: HOALT | date: 2026-12-14 | via: chat | quote: "record P1.review.1.changes" | notes: Thêm dòng verify trigger task_archive_completion_trigger vào runbook-production-deploy.md <!-- gate:P1.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P1** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P1.review.1.commit -->

## P1 · Artifacts: drizzle dossier + locale union + runbook · authorization (attempt 2)
Scope: apps/api/drizzle/**, apps/api/src/database/**, i18n/**
- [x] **AUTHORIZE the agent to start P1** | by: HOALT | date: 2026-12-14 | via: chat | quote: "Cho phép rework" <!-- gate:P1.authorize.2 -->

## P1 · Artifacts: drizzle dossier + locale union + runbook · review round 2
Report: execution/p01.md · diff: review/p01-diff.md · code review: review/p01-review.md
- [x] **APPROVE P1** | by: HOALT | date: 2026-12-14 | via: chat | quote: "duyệt P1" <!-- gate:P1.review.2.approve -->
- [ ] **REQUEST CHANGES on P1** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P1.review.2.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P1** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-14 | via: chat | quote: "Commit P1 ngay" <!-- gate:P1.review.2.commit -->

## P2 · Packages, plugins, infra, mobile, tests · authorization (attempt 1)
Scope: packages/**, plugins/**, examples/**, catalog/**, charts/**, scripts/**, .github/**, apps/mobile/**, apps/site/**, apps/docs/**, apps/api/package.json, apps/web/package.json, package.json, pnpm-lock.yaml, pnpm-workspace.yaml, .dockerignore, .gitignore, CONTRIBUTING.md, ENVIRONMENT_SETUP.md, renovate.json, tests/**
- [x] **AUTHORIZE the agent to start P2** | by: HOALT | date: 2026-12-14 | via: chat | quote: "Start P2 now" <!-- gate:P2.authorize.1 -->

## P2 · Packages, plugins, infra, mobile, tests · review round 1
Report: execution/p02.md · diff: review/p02-diff.md · code review: review/p02-review.md
- [x] **APPROVE P2** | by: HOALT | date: 2026-12-14 | via: chat | quote: "duyệt P2" <!-- gate:P2.review.1.approve -->
- [ ] **REQUEST CHANGES on P2** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P2.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P2** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-14 | via: chat | quote: "Commit P2 ngay" <!-- gate:P2.review.1.commit -->

## P3 · API surface + OpenAPI · authorization (attempt 1)
Scope: apps/api/**, apps/docs/openapi.json
- [x] **AUTHORIZE the agent to start P3** | by: HOALT | date: 2026-12-14 | via: chat | quote: "Start P3 now" <!-- gate:P3.authorize.1 -->

## P4 · Web surface · authorization (attempt 1)
Scope: apps/web/**
- [x] **AUTHORIZE the agent to start P4** | by: HOALT | date: 2026-12-14 | via: chat | quote: "Start P4 now" <!-- gate:P4.authorize.1 -->

## P3 · API surface + OpenAPI · review round 1
Report: execution/p03.md · diff: review/p03-diff.md · code review: review/p03-review.md
- [x] **APPROVE P3** | by: HOALT | date: 2026-12-14 | via: chat | quote: "duyệt P3" <!-- gate:P3.review.1.approve -->
- [ ] **REQUEST CHANGES on P3** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P3.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P3** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-14 | via: chat | quote: "Commit P3 ngay (Recommended)" <!-- gate:P3.review.1.commit -->

## P4 · Web surface · review round 1
Report: execution/p04.md · diff: review/p04-diff.md · code review: review/p04-review.md
- [x] **APPROVE P4** | by: HOALT | date: 2026-12-14 | via: chat | quote: "duyệt P4" <!-- gate:P4.review.1.approve -->
- [ ] **REQUEST CHANGES on P4** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P4.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P4** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-14 | via: chat | quote: "P4.review.1.commit" <!-- gate:P4.review.1.commit -->

## P5 · Semantic integration + regression tests · authorization (attempt 1)
Scope: apps/api/src/activity/**, apps/api/src/task/controllers/create-task.ts, apps/api/src/ws/**, apps/api/src/notification-preferences/**, apps/web/src/hooks/**, tests/api-integration/**, tests/api/**
- [x] **AUTHORIZE the agent to start P5** | by: HOALT | date: 2026-12-14 | via: chat | quote: "start P5" <!-- gate:P5.authorize.1 -->

## P5 · Semantic integration + regression tests · review round 1
Report: execution/p05.md · diff: review/p05-diff.md · code review: review/p05-review.md
- [x] **APPROVE P5** | by: HOALT | date: 2026-12-14 | via: chat | quote: "duyệt P5" <!-- gate:P5.review.1.approve -->
- [ ] **REQUEST CHANGES on P5** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P5.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P5** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-14 | via: chat | quote: "commit P5" <!-- gate:P5.review.1.commit -->

## P6 · CI fixes · authorization (attempt 1)
Scope: apps/**, packages/**, tests/**, i18n/**, .github/**, scripts/**
- [x] **AUTHORIZE the agent to start P6** | by: HOALT | date: 2026-12-14 | via: chat | quote: "start P6" <!-- gate:P6.authorize.1 -->

## P6 · CI fixes · review round 1
Report: execution/p06.md · diff: review/p06-diff.md · code review: review/p06-review.md
- [x] **APPROVE P6** | by: HOALT | date: 2026-12-14 | via: chat | quote: "duyệt P6 và commit P6" <!-- gate:P6.review.1.approve -->
- [ ] **REQUEST CHANGES on P6** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P6.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P6** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-14 | via: chat | quote: "duyệt P6 và commit P6" <!-- gate:P6.review.1.commit -->
