# Approvals: sync-upstream-2026-12-25

> Decisions of the human (the user) are recorded here. Two ways to record one:
> 1. The user ticks the box in an editor: change `[ ]` to `[x]`, write your name after `by:` and the date after `date:`.
> 2. The user approves in chat (or by clicking Approve in Plannotator) and the agent records it with
>    `wf record <ID> --by "<user name>" --via chat --quote "<the user's own words>"`.
> The agent may record a decision ONLY after the user has explicitly said it in this conversation. The agent must never decide for the user.
> New items are added at the bottom. Run `wf status` to see what is waiting.


## G1 · Requirements approval
Review: requirement-spec.md (review sheet: review/gate-G1.md)
- [x] **APPROVE G1** | by: HOALT | date: 2026-12-25 | via: chat | quote: "approve G1" <!-- gate:G1 -->

## G3 · Implementation plan approval
Review: implementation-plan.md (review sheet: review/gate-G3.md)
- [x] **APPROVE G3** | by: HOALT | date: 2026-12-26 | via: chat | quote: "approve g3" <!-- gate:G3 -->

## G4 · Final acceptance
Review: review/final-acceptance-report.md (review sheet: review/gate-G4.md)
- [x] **APPROVE G4** | by: HOALT | date: 2026-12-27 | via: chat | quote: "Approve g4" <!-- gate:G4 -->

## P1 · Artifacts: i18n union + repo config + CI policy · authorization (attempt 1)
Scope: i18n/**, .github/**, AGENTS.md, README.md, CHANGELOG.md, CONTRIBUTING.md, Dockerfile.kaneo, .dockerignore, .env.sample, charts/**, patches/**, renovate.json, release.config.js
- [x] **AUTHORIZE the agent to start P1** | by: HOALT | date: 2026-12-26 | via: chat | quote: "start P1" <!-- gate:P1.authorize.1 -->

## P1 · Artifacts: i18n union + repo config + CI policy · review round 1
Report: execution/p01.md · diff: review/p01-diff.md · code review: review/p01-review.md
- [x] **APPROVE P1** | by: HOALT | date: 2026-12-26 | via: chat | quote: "Approve P1" <!-- gate:P1.review.1.approve -->
- [ ] **REQUEST CHANGES on P1** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P1.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P1** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-26 | via: chat | quote: "Commit p1" <!-- gate:P1.review.1.commit -->

## P2 · Packages, plugins, scripts, mobile, docs, site + lockfile · authorization (attempt 1)
Scope: packages/**, plugins/**, examples/**, catalog/**, scripts/**, apps/mobile/**, apps/site/**, apps/docs/core/**, apps/docs/docs.json, apps/api/package.json, apps/web/package.json, package.json, pnpm-workspace.yaml, pnpm-lock.yaml
- [x] **AUTHORIZE the agent to start P2** | by: HOALT | date: 2026-12-26 | via: chat | quote: "Start p2" <!-- gate:P2.authorize.1 -->

## P2 · Packages, plugins, scripts, mobile, docs, site + lockfile · review round 1
Report: execution/p02.md · diff: review/p02-diff.md · code review: review/p02-review.md
- [x] **APPROVE P2** | by: HOALT | date: 2026-12-26 | via: chat | quote: "Approve p2" <!-- gate:P2.review.1.approve -->
- [ ] **REQUEST CHANGES on P2** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P2.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P2** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-26 | via: chat | quote: "Commit" <!-- gate:P2.review.1.commit -->

## P3 · API surface + tests + OpenAPI · authorization (attempt 1)
Scope: apps/api/**, tests/**, apps/docs/openapi.json
- [x] **AUTHORIZE the agent to start P3** | by: HOALT | date: 2026-12-26 | via: chat | quote: "Start p3" <!-- gate:P3.authorize.1 -->

## P4 · Web surface · authorization (attempt 1)
Scope: apps/web/**
- [x] **AUTHORIZE the agent to start P4** | by: HOALT | date: 2026-12-26 | via: chat | quote: "start P4" <!-- gate:P4.authorize.1 -->

## P3 · API surface + tests + OpenAPI · review round 1
Report: execution/p03.md · diff: review/p03-diff.md · code review: review/p03-review.md
- [x] **APPROVE P3** | by: HOALT | date: 2026-12-26 | via: chat | quote: "Approve 3 commit, ghi lai quyết định về intake" <!-- gate:P3.review.1.approve -->
- [ ] **REQUEST CHANGES on P3** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P3.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P3** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-26 | via: chat | quote: "Approve 3 commit, ghi lai quyết định về intake" <!-- gate:P3.review.1.commit -->

## P4 · Web surface · review round 1
Report: execution/p04.md · diff: review/p04-diff.md · code review: review/p04-review.md
- [x] **APPROVE P4** | by: HOALT | date: 2026-12-26 | via: chat | quote: "approve + commit" <!-- gate:P4.review.1.approve -->
- [ ] **REQUEST CHANGES on P4** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P4.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P4** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-26 | via: chat | quote: "approve + commit" <!-- gate:P4.review.1.commit -->

## P5 · CI fixes + PR body · authorization (attempt 1)
Scope: apps/**, packages/**, plugins/**, tests/**, i18n/**, .github/**, scripts/**
- [x] **AUTHORIZE the agent to start P5** | by: HOALT | date: 2026-12-26 | via: chat | quote: "start P5" <!-- gate:P5.authorize.1 -->

## P5 · CI fixes + PR body · blocked (GitHub Actions disabled for lthoa1807/kaneo: PR #48 has no Fork CI runs and workflow_dispatch returns HTTP 422 'Actions has been disabled for this repository'. Need user to enable Actions, then rerun Fork CI.)
- [x] **UNBLOCK P5** (the problem is resolved; put instructions in notes) | by: HOALT | date: 2026-12-27 | via: chat | quote: "Đã bật, kiểm tra trước đó tại sao tắt, ai tắt" | notes: GitHub Actions enabled by owner <!-- gate:P5.unblock.1 -->

## P5 · CI fixes + PR body · review round 1
Report: execution/p05.md · diff: review/p05-diff.md · code review: review/p05-review.md
- [x] **APPROVE P5** | by: HOALT | date: 2026-12-27 | via: chat | quote: "Approve p5" <!-- gate:P5.review.1.approve -->
- [ ] **REQUEST CHANGES on P5** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P5.review.1.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P5** (optional: leave unticked to commit yourself) | by: HOALT | date: 2026-12-27 | via: chat | quote: "Commit" <!-- gate:P5.review.1.commit -->
