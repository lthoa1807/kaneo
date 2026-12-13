# Approvals: workspace-field-metadata

> Decisions of the human (the user) are recorded here. Two ways to record one:
> 1. The user ticks the box in an editor: change `[ ]` to `[x]`, write your name after `by:` and the date after `date:`.
> 2. The user approves in chat (or by clicking Approve in Plannotator) and the agent records it with
>    `wf record <ID> --by "<user name>" --via chat --quote "<the user's own words>"`.
> The agent may record a decision ONLY after the user has explicitly said it in this conversation. The agent must never decide for the user.
> New items are added at the bottom. Run `wf status` to see what is waiting.


## G1 · Requirements approval
Review: requirement-spec.md (review sheet: review/gate-G1.md)
- [x] **APPROVE G1** | by: lthoa1807 | date: 2026-12-13 | via: plannotator | quote: "Approved via Plannotator gate (decision: approved, 0 annotations)" <!-- gate:G1 -->

## G3 · Implementation plan approval
Review: implementation-plan.md (review sheet: review/gate-G3.md)
- [x] **APPROVE G3** | by: lthoa1807 | date: 2026-12-13 | via: chat | quote: "Aplrove g3" <!-- gate:G3 -->

## G4 · Final acceptance
Review: review/final-acceptance-report.md (review sheet: review/gate-G4.md)
- [x] **APPROVE G4** | by: lthoa1807 | date: 2026-12-13 | via: plannotator | quote: "Approved via Plannotator gate (decision: approved, 0 annotations)" <!-- gate:G4 -->

## P1 · Description end to end · authorization (attempt 1)
Scope: apps/api/src/database/**, apps/api/src/project-field/**, apps/api/drizzle/**, apps/web/src/components/project-fields/**, apps/web/src/components/settings/project-fields/**, i18n/**, tests/api-integration/project-field-definitions.test.ts, apps/docs/openapi.json, docs/feature-development/workspace-field-metadata/**
- [x] **AUTHORIZE the agent to start P1** | by: lthoa1807 | date: 2026-12-13 | via: chat | quote: "Start p1" <!-- gate:P1.authorize.1 -->

## P1 · Description end to end · review round 1
Report: execution/p01.md · diff: review/p01-diff.md · code review: review/p01-review.md
- [x] **APPROVE P1** | by: lthoa1807 | date: 2026-12-13 | via: chat | quote: "Approve P1" <!-- gate:P1.review.1.approve -->
- [ ] **REQUEST CHANGES on P1** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P1.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P1** (optional: leave unticked to commit yourself) | by: lthoa1807 | date: 2026-12-13 | via: chat | quote: "Commit p1" <!-- gate:P1.review.1.commit -->

## P2 · Agent metadata: readOnly + revision · authorization (attempt 1)
Scope: apps/api/src/project-field/**, apps/web/src/components/project-fields/types.ts, tests/api-integration/project-field-definitions.test.ts, apps/docs/openapi.json, docs/feature-development/workspace-field-metadata/**
- [x] **AUTHORIZE the agent to start P2** | by: lthoa1807 | date: 2026-12-13 | via: chat | quote: "Strart p2" <!-- gate:P2.authorize.1 -->

## P2 · Agent metadata: readOnly + revision · review round 1
Report: execution/p02.md · diff: review/p02-diff.md · code review: review/p02-review.md
- [x] **APPROVE P2** | by: lthoa1807 | date: 2026-12-13 | via: chat | quote: "Approve P2" <!-- gate:P2.review.1.approve -->
- [ ] **REQUEST CHANGES on P2** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P2.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P2** (optional: leave unticked to commit yourself) | by: lthoa1807 | date: 2026-12-13 | via: chat | quote: "Commit P2" <!-- gate:P2.review.1.commit -->
