# Approvals: field-display-label

> Decisions of the human (the user) are recorded here. Two ways to record one:
> 1. The user ticks the box in an editor: change `[ ]` to `[x]`, write your name after `by:` and the date after `date:`.
> 2. The user approves in chat (or by clicking Approve in Plannotator) and the agent records it with
>    `wf record <ID> --by "<user name>" --via chat --quote "<the user's own words>"`.
> The agent may record a decision ONLY after the user has explicitly said it in this conversation. The agent must never decide for the user.
> New items are added at the bottom. Run `wf status` to see what is waiting.
> User: hoalt


## G1 · Requirements approval
Review: requirement-spec.md (review sheet: review/gate-G1.md)
- [x] **APPROVE G1** | by: hoalt | date: 2026-12-14 | via: plannotator | quote: "Approved via Plannotator gate (decision: approved, 0 annotations)" <!-- gate:G1 -->

## G3 · Implementation plan approval
Review: implementation-plan.md (review sheet: review/gate-G3.md)
- [x] **APPROVE G3** | by: hoalt | date: 2026-12-14 | via: plannotator | quote: "Approved via Plannotator gate (decision: approved, 0 annotations)" <!-- gate:G3 -->

## G4 · Final acceptance
Review: review/final-acceptance-report.md (review sheet: review/gate-G4.md)
- [x] **APPROVE G4** | by: hoalt | date: 2026-12-14 | via: chat | quote: "approve G4" <!-- gate:G4 -->

## P1 · Label column, API contract and settings UI · authorization (attempt 1)
Scope: apps/api/drizzle/**, apps/api/src/database/schema.ts, apps/api/src/project-field/**, apps/docs/openapi.json, apps/web/src/components/settings/project-fields/**, apps/web/src/lib/field-display-name.ts, apps/web/src/lib/field-display-name.test.ts, i18n/en-US.json
- [x] **AUTHORIZE the agent to start P1** | by: hoalt | date: 2026-12-14 | via: chat | quote: "sửa scope P1 sau đó Authorize P1" <!-- gate:P1.authorize.1 -->

## P1 · Label column, API contract and settings UI · review round 1
Report: execution/p01.md · diff: review/p01-diff.md · code review: review/p01-review.md
- [x] **APPROVE P1** | by: hoalt | date: 2026-12-14 | via: chat | quote: "approve" <!-- gate:P1.review.1.approve -->
- [ ] **REQUEST CHANGES on P1** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P1.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P1** (optional: leave unticked to commit yourself) | by: hoalt | date: 2026-12-14 | via: chat | quote: "thực hiện commit" <!-- gate:P1.review.1.commit -->

## P2 · Display name in task/table readers and CSV · authorization (attempt 1)
Scope: apps/web/src/components/task/**, apps/web/src/components/custom-fields/**, apps/web/src/components/project-table/**, apps/web/src/components/project/**, apps/web/src/components/settings/project-fields/project-field-formula-editor.tsx, apps/web/src/components/settings/project-general/**, apps/api/src/project-field/csv.ts, apps/api/src/project-field/csv.test.ts, apps/api/src/project-field/controllers/export-project-field-table.test.ts
- [x] **AUTHORIZE the agent to start P2** | by: hoalt | date: 2026-12-14 | via: chat | quote: "P2.authorize.1" <!-- gate:P2.authorize.1 -->

## P2 · Display name in task/table readers and CSV · review round 1
Report: execution/p02.md · diff: review/p02-diff.md · code review: review/p02-review.md
- [x] **APPROVE P2** | by: hoalt | date: 2026-12-14 | via: chat | quote: "Approve P2" <!-- gate:P2.review.1.approve -->
- [ ] **REQUEST CHANGES on P2** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P2.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P2** (optional: leave unticked to commit yourself) | by: hoalt | date: 2026-12-14 | via: chat | quote: "P2.review.1.commit" <!-- gate:P2.review.1.commit -->
