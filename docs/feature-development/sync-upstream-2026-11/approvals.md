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
- [ ] **APPROVE G4** | by: ________ | date: ____-__-__ <!-- gate:G4 -->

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
