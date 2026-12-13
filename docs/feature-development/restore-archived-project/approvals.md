# Approvals: restore-archived-project

> Decisions of the human (the user) are recorded here. Two ways to record one:
> 1. The user ticks the box in an editor: change `[ ]` to `[x]`, write your name after `by:` and the date after `date:`.
> 2. The user approves in chat (or by clicking Approve in Plannotator) and the agent records it with
>    `wf record <ID> --by "<user name>" --via chat --quote "<the user's own words>"`.
> The agent may record a decision ONLY after the user has explicitly said it in this conversation. The agent must never decide for the user.
> New items are added at the bottom. Run `wf status` to see what is waiting.


## G3 · Implementation plan approval
Review: implementation-plan.md (review sheet: review/gate-G3.md)
- [x] **APPROVE G3** | by: HOALT | date: 2026-12-13 | via: plannotator | quote: "Approved in Plannotator (decision: approved, 0 annotations)" <!-- gate:G3 -->

## P1 · Restore from archived rows · authorization (attempt 1)
Scope: apps/web/src/components/project-list/**, apps/web/src/components/project-table/**, apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects*
- [x] **AUTHORIZE the agent to start P1** | by: HOALT | date: 2026-12-13 | via: chat | quote: "Xoá ARCHITECTURE.md + start P1" <!-- gate:P1.authorize.1 -->

## P1 · Restore from archived rows · review round 1
Report: execution/p01.md · diff: review/p01-diff.md · code review: review/p01-review.md
- [x] **APPROVE P1** | by: HOALT | date: 2026-12-13 | via: chat | quote: "Approve" <!-- gate:P1.review.1.approve -->
- [ ] **REQUEST CHANGES on P1** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P1.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P1** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-13 | via: chat | quote: "Commit" <!-- gate:P1.review.1.commit -->
