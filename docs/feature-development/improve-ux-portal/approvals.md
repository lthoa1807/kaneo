# Approvals: improve-ux-portal

> Decisions of the human (the user) are recorded here. Two ways to record one:
> 1. The user ticks the box in an editor: change `[ ]` to `[x]`, write your name after `by:` and the date after `date:`.
> 2. The user approves in chat (or by clicking Approve in Plannotator) and the agent records it with
>    `wf record <ID> --by "<user name>" --via chat --quote "<the user's own words>"`.
> The agent may record a decision ONLY after the user has explicitly said it in this conversation. The agent must never decide for the user.
> New items are added at the bottom. Run `wf status` to see what is waiting.
> User: HOALT


## G1 · Requirements approval
Review: requirement-spec.md (review sheet: review/gate-G1.md)
- [x] **APPROVE G1** | by: HOALT | date: 2026-11-29 | via: plannotator | quote: "approve" <!-- gate:G1 -->

## G2 · UX/UI design approval
Review: design/ (ux-spec.md, ui-spec.md, user-flow.md, prototype/) (review sheet: review/gate-G2.md)
- [x] **APPROVE G2** | by: HOALT | date: 2026-11-29 | via: plannotator | quote: "apprve" <!-- gate:G2 -->

## G3 · Implementation plan approval
Review: implementation-plan.md (review sheet: review/gate-G3.md)
- [x] **APPROVE G3** | by: HOALT | date: 2026-11-29 | via: plannotator | quote: "approved" <!-- gate:G3 -->

## G4 · Final acceptance
Review: review/final-acceptance-report.md (review sheet: review/gate-G4.md)
- [x] **APPROVE G4** | by: HOALT | date: 2026-11-30 | via: plannotator | quote: "approved" <!-- gate:G4 -->

## P1 · Copy, states and one current step · authorization (attempt 1)
Scope: i18n/en-US.json, apps/web/src/components/intake/**, apps/web/src/hooks/queries/intake/**
- [x] **AUTHORIZE the agent to start P1** | by: HOALT | date: 2026-11-29 | via: chat | quote: "Bắt đầu P1" <!-- gate:P1.authorize.1 -->

## P7 · Route guard and shell accessibility · authorization (attempt 1)
Scope: apps/web/src/routes/**, apps/web/src/components/**, i18n/en-US.json
- [x] **AUTHORIZE the agent to start P7** | by: HOALT | date: 2026-11-30 | via: chat | quote: "authorize P7" <!-- gate:P7.authorize.1 -->

## P1 · Copy, states and one current step · review round 1
Report: execution/p01.md · diff: review/p01-diff.md · code review: review/p01-review.md
- [x] **APPROVE P1** | by: HOALT | date: 2026-11-29 | via: plannotator | quote: "Code review completed — no changes requested." <!-- gate:P1.review.1.approve -->
- [ ] **REQUEST CHANGES on P1** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P1.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P1** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P1.review.1.commit -->

## P2 · Mobile and keyboard reachability · authorization (attempt 1)
Scope: apps/web/src/components/intake/**, apps/web/src/components/ui/dialog.tsx
- [x] **AUTHORIZE the agent to start P2** | by: HOALT | date: 2026-11-29 | via: chat | quote: "bắt đầu P2" <!-- gate:P2.authorize.1 -->

## P3 · Staff context and lifecycle actions · authorization (attempt 1)
Scope: apps/web/src/components/intake/**, apps/api/src/intake/controllers/list-intake-activity.ts, apps/api/src/intake/response.ts
- [x] **AUTHORIZE the agent to start P3** | by: HOALT | date: 2026-11-29 | via: chat | quote: "Bắt đầu p3" <!-- gate:P3.authorize.1 -->

## P4 · Heading, finished filter, staff queue · authorization (attempt 1)
Scope: apps/api/src/intake/**, apps/web/src/components/intake/**, apps/web/src/fetchers/intake/**, apps/web/src/hooks/queries/intake/**, i18n/en-US.json, apps/docs/openapi.json
- [x] **AUTHORIZE the agent to start P4** | by: HOALT | date: 2026-11-29 | via: chat | quote: "start P4" <!-- gate:P4.authorize.1 -->

## P2 · Mobile and keyboard reachability · review round 1
Report: execution/p02.md · diff: review/p02-diff.md · code review: review/p02-review.md
- [x] **APPROVE P2** | by: HOALT | date: 2026-11-29 | via: chat | quote: "Approve p2" <!-- gate:P2.review.1.approve -->
- [ ] **REQUEST CHANGES on P2** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P2.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P2** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P2.review.1.commit -->

## P3 · Staff context and lifecycle actions · review round 1
Report: execution/p03.md · diff: review/p03-diff.md · code review: review/p03-review.md
- [x] **APPROVE P3** | by: HOALT | date: 2026-11-29 | via: chat | quote: "approve P3" <!-- gate:P3.review.1.approve -->
- [ ] **REQUEST CHANGES on P3** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P3.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P3** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P3.review.1.commit -->

## P5 · Assignee · authorization (attempt 1)
Scope: apps/api/src/database/schema.ts, apps/api/drizzle/**, apps/api/src/intake/**, apps/web/src/components/intake/**, apps/web/src/fetchers/intake/**, apps/web/src/hooks/mutations/intake/**, i18n/en-US.json, apps/docs/openapi.json, tests/api-integration/**
- [x] **AUTHORIZE the agent to start P5** | by: HOALT | date: 2026-11-29 | via: chat | quote: "start P5" <!-- gate:P5.authorize.1 -->

## P6 · Read-only staff scope · authorization (attempt 1)
Scope: apps/api/src/intake/shared/intake-actor.ts, apps/api/src/intake/controllers/list-intake-requests.ts, apps/api/src/intake/controllers/get-intake-request.ts, apps/api/src/workspace-members/is-guest-role.ts, apps/web/src/components/intake/**, tests/api-integration/**
- [x] **AUTHORIZE the agent to start P6** | by: HOALT | date: 2026-11-30 | via: chat | quote: "authorize P6 (và hướng xử lý P5-F5)" <!-- gate:P6.authorize.1 -->

## P4 · Heading, finished filter, staff queue · review round 1
Report: execution/p04.md · diff: review/p04-diff.md · code review: review/p04-review.md
- [x] **APPROVE P4** | by: HOALT | date: 2026-11-29 | via: plannotator | quote: "Approved in Plannotator (APPROVE, 0 annotations)" <!-- gate:P4.review.1.approve -->
- [ ] **REQUEST CHANGES on P4** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P4.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P4** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P4.review.1.commit -->

## P5 · Assignee · review round 1
Report: execution/p05.md · diff: review/p05-diff.md · code review: review/p05-review.md
- [ ] **APPROVE P5** | by: ________ | date: ____-__-__ <!-- gate:P5.review.1.approve -->
- [x] **REQUEST CHANGES on P5** (write what to change in notes) | by: HOALT | date: 2026-11-29 | via: chat | quote: "tiến hành P5.revire.1.changes cho scope P5" | notes: Fix the four delegate-mode findings within P5 scope: (1) copy the member array instead of mutating the TanStack Query cache in intake-assignee-select.tsx; (2) re-read the assignee inside the transaction (SELECT ... FOR UPDATE) so a member's clear cannot remove someone else's assignment, and use that row for the activity's from; (3) add integration tests for a member clearing their own name and for re-assigning the current holder (no second activity entry); (4) skip the assignee name lookup for guests in get-intake-request.ts. <!-- gate:P5.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P5** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P5.review.1.commit -->

## P5 · Assignee · authorization (attempt 2)
Scope: apps/api/src/database/schema.ts, apps/api/drizzle/**, apps/api/src/intake/**, apps/web/src/components/intake/**, apps/web/src/fetchers/intake/**, apps/web/src/hooks/mutations/intake/**, i18n/en-US.json, apps/docs/openapi.json, tests/api-integration/**
- [x] **AUTHORIZE the agent to start P5** | by: HOALT | date: 2026-11-29 | via: chat | quote: "tiến hành P5.revire.1.changes cho scope P5" <!-- gate:P5.authorize.2 -->

## P5 · Assignee · review round 2
Report: execution/p05.md · diff: review/p05-diff.md · code review: review/p05-review.md
- [x] **APPROVE P5** | by: HOALT | date: 2026-11-29 | via: chat | quote: "ok rồi thì duyệt" <!-- gate:P5.review.2.approve -->
- [ ] **REQUEST CHANGES on P5** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P5.review.2.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P5** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-11-29 | via: chat | quote: "cho commit P5, có thể gợi ý lệnh" <!-- gate:P5.review.2.commit -->

## P6 · Read-only staff scope · review round 1
Report: execution/p06.md · diff: review/p06-diff.md · code review: review/p06-review.md
- [ ] **APPROVE P6** | by: ________ | date: ____-__-__ <!-- gate:P6.review.1.approve -->
- [x] **REQUEST CHANGES on P6** (write what to change in notes) | by: HOALT | date: 2026-11-30 | via: chat | quote: "Sửa P6-F4 ngay" | notes: P6-F4: the read-only note renders for staff while the capability query is still loading; gate it on !isCheckingPermissions && !canUpdateIntake() and cover the loading case in staff-intake-page.test.tsx. <!-- gate:P6.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P6** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P6.review.1.commit -->

## P6 · Read-only staff scope · authorization (attempt 2)
Scope: apps/api/src/intake/shared/intake-actor.ts, apps/api/src/intake/controllers/list-intake-requests.ts, apps/api/src/intake/controllers/get-intake-request.ts, apps/api/src/workspace-members/is-guest-role.ts, apps/web/src/components/intake/**, tests/api-integration/**
- [x] **AUTHORIZE the agent to start P6** | by: HOALT | date: 2026-11-30 | via: chat | quote: "Sửa P6-F4 ngay" <!-- gate:P6.authorize.2 -->

## P6 · Read-only staff scope · review round 2
Report: execution/p06.md · diff: review/p06-diff.md · code review: review/p06-review.md
- [x] **APPROVE P6** | by: HOALT | date: 2026-11-30 | via: chat | quote: "cho commit P6 / Approve P6 rồi commit" <!-- gate:P6.review.2.approve -->
- [ ] **REQUEST CHANGES on P6** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P6.review.2.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P6** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-11-30 | via: chat | quote: "cho commit P6 / Approve P6 rồi commit" <!-- gate:P6.review.2.commit -->

## P7 · Route guard and shell accessibility · review round 1
Report: execution/p07.md · diff: review/p07-diff.md · code review: review/p07-review.md
- [x] **APPROVE P7** | by: HOALT | date: 2026-11-30 | via: chat | quote: "Approve và commit" <!-- gate:P7.review.1.approve -->
- [ ] **REQUEST CHANGES on P7** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P7.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P7** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-11-30 | via: chat | quote: "Approve và commit" <!-- gate:P7.review.1.commit -->
