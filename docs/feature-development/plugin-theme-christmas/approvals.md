# Approvals: plugin-theme-christmas

> Decisions of the human (the user) are recorded here. Two ways to record one:
> 1. The user ticks the box in an editor: change `[ ]` to `[x]`, write your name after `by:` and the date after `date:`.
> 2. The user approves in chat (or by clicking Approve in Plannotator) and the agent records it with
>    `wf record <ID> --by "<user name>" --via chat --quote "<the user's own words>"`.
> The agent may record a decision ONLY after the user has explicitly said it in this conversation. The agent must never decide for the user.
> New items are added at the bottom. Run `wf status` to see what is waiting.


## G1 · Requirements approval
Review: requirement-spec.md (review sheet: review/gate-G1.md)
- [x] **APPROVE G1** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "approve G1" <!-- gate:G1 -->

## G2 · UX/UI design approval
Review: design/ (ux-spec.md, ui-spec.md, user-flow.md, prototype/) (review sheet: review/gate-G2.md)
- [x] **APPROVE G2** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "approve prototype" <!-- gate:G2 -->

## G3 · Implementation plan approval
Review: implementation-plan.md (review sheet: review/gate-G3.md)
- [x] **APPROVE G3** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Approve G3" <!-- gate:G3 -->

## G4 · Final acceptance
Review: review/final-acceptance-report.md (review sheet: review/gate-G4.md)
- [x] **APPROVE G4** | by: Hoalt | date: 2026-12-16 | via: plannotator | quote: "Approved on the Plannotator gate page (final acceptance report + gate G4 sheet, 0 annotations)" <!-- gate:G4 -->

## P1 · SDK effects contribution and runtime selection · authorization (attempt 1)
Scope: packages/plugin-sdk/src/web/**, apps/web/src/lib/plugins/runtime/normalize-web-definition.ts, apps/web/src/lib/plugins/runtime/normalize-web-definition.test.ts, apps/web/src/lib/plugins/runtime/select-contributions.ts, apps/web/src/lib/plugins/runtime/select-contributions.test.ts
- [x] **AUTHORIZE the agent to start P1** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Bắt đầu P1" <!-- gate:P1.authorize.1 -->

## P1 · SDK effects contribution and runtime selection · review round 1
Report: execution/p01.md · diff: review/p01-diff.md · code review: review/p01-review.md
- [x] **APPROVE P1** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Approve P1" <!-- gate:P1.review.1.approve -->
- [ ] **REQUEST CHANGES on P1** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P1.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P1** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P1.review.1.commit -->

## P2 · Preferences effects, data-effects and seasonal banner · authorization (attempt 1)
Scope: apps/web/src/store/user-preferences.ts, apps/web/src/store/effects-preference.ts, apps/web/src/store/effects-preference.test.ts, apps/web/src/hooks/use-effects.ts, apps/web/src/hooks/use-user-preferences-effects.ts, apps/web/src/components/common/layout.tsx, apps/web/src/components/common/project-layout.tsx, apps/web/src/components/workspace-switcher.tsx, apps/web/src/components/settings/preferences/preferences-page.tsx, apps/web/src/components/settings/preferences/effects-row.tsx, apps/web/src/components/settings/preferences/effects-row.test.tsx, apps/web/src/components/seasonal-banner/seasonal-banner.tsx, apps/web/src/components/seasonal-banner/seasonal-banner.test.tsx, i18n/**
- [x] **AUTHORIZE the agent to start P2** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Bắt đầu P2" <!-- gate:P2.authorize.1 -->

## P2 · Preferences effects, data-effects and seasonal banner · review round 1
Report: execution/p02.md · diff: review/p02-diff.md · code review: review/p02-review.md
- [ ] **APPROVE P2** | by: ________ | date: ____-__-__ <!-- gate:P2.review.1.approve -->
- [x] **REQUEST CHANGES on P2** (write what to change in notes) | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Ponytail review and fix" | notes: Fix Ponytail findings: test effects=off hides banner; aria-describedby on disabled banner reason; resolve pack once; banner body wraps; drop duplicated preview token list <!-- gate:P2.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P2** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P2.review.1.commit -->

## P2 · Preferences effects, data-effects and seasonal banner · authorization (attempt 2)
Scope: apps/web/src/store/user-preferences.ts, apps/web/src/store/effects-preference.ts, apps/web/src/store/effects-preference.test.ts, apps/web/src/hooks/use-effects.ts, apps/web/src/hooks/use-user-preferences-effects.ts, apps/web/src/components/common/layout.tsx, apps/web/src/components/common/project-layout.tsx, apps/web/src/components/workspace-switcher.tsx, apps/web/src/components/settings/preferences/preferences-page.tsx, apps/web/src/components/settings/preferences/effects-row.tsx, apps/web/src/components/settings/preferences/effects-row.test.tsx, apps/web/src/components/seasonal-banner/seasonal-banner.tsx, apps/web/src/components/seasonal-banner/seasonal-banner.test.tsx, i18n/**
- [x] **AUTHORIZE the agent to start P2** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Ponytail review and fix" <!-- gate:P2.authorize.2 -->

## P2 · Preferences effects, data-effects and seasonal banner · review round 2
Report: execution/p02.md · diff: review/p02-diff.md · code review: review/p02-review.md
- [ ] **APPROVE P2** | by: ________ | date: ____-__-__ <!-- gate:P2.review.2.approve -->
- [x] **REQUEST CHANGES on P2** (write what to change in notes) | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Fix schema" | notes: OCR P02-1: regenerate i18n/schema.json before approval <!-- gate:P2.review.2.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P2** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P2.review.2.commit -->

## P2 · Preferences effects, data-effects and seasonal banner · authorization (attempt 3)
Scope: apps/web/src/store/user-preferences.ts, apps/web/src/store/effects-preference.ts, apps/web/src/store/effects-preference.test.ts, apps/web/src/hooks/use-effects.ts, apps/web/src/hooks/use-user-preferences-effects.ts, apps/web/src/components/common/layout.tsx, apps/web/src/components/common/project-layout.tsx, apps/web/src/components/workspace-switcher.tsx, apps/web/src/components/settings/preferences/preferences-page.tsx, apps/web/src/components/settings/preferences/effects-row.tsx, apps/web/src/components/settings/preferences/effects-row.test.tsx, apps/web/src/components/seasonal-banner/seasonal-banner.tsx, apps/web/src/components/seasonal-banner/seasonal-banner.test.tsx, i18n/**
- [x] **AUTHORIZE the agent to start P2** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Fix schema" <!-- gate:P2.authorize.3 -->

## P2 · Preferences effects, data-effects and seasonal banner · review round 3
Report: execution/p02.md · diff: review/p02-diff.md · code review: review/p02-review.md
- [x] **APPROVE P2** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "approve P2" <!-- gate:P2.review.3.approve -->
- [ ] **REQUEST CHANGES on P2** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P2.review.3.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P2** (optional: leave unticked to commit yourself) | by: Hoalt | date: 2026-12-15 | via: chat | quote: "P2.review.3.commit" <!-- gate:P2.review.3.commit -->

## P3 · Christmas effect pack and shipping · authorization (attempt 1)
Scope: plugins/christmas/**, packages/plugin-loader/src/official/**, apps/api/package.json, Dockerfile.kaneo, apps/docs/core/plugins/reference.mdx, pnpm-lock.yaml
- [x] **AUTHORIZE the agent to start P3** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Thực hiện p3" <!-- gate:P3.authorize.1 -->

## P4 · Effects on every signed-in surface · authorization (attempt 1)
Scope: apps/web/src/routes/_layout.tsx, apps/web/src/components/effects/**, apps/web/src/components/settings/settings-shell.tsx, apps/web/src/components/settings/settings-header.tsx
- [x] **AUTHORIZE the agent to start P4** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Ok lam p4" <!-- gate:P4.authorize.1 -->

## P5 · Built-in default-off enablement · authorization (attempt 1)
Scope: packages/plugin-loader/src/official/official-plugins.ts, apps/api/src/plugin-host/**, tests/api/plugin-host/**, apps/docs/core/plugins/index.mdx
- [x] **AUTHORIZE the agent to start P5** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "làm P5" <!-- gate:P5.authorize.1 -->

## P4 · Effects on every signed-in surface · review round 1
Report: execution/p04.md · diff: review/p04-diff.md · code review: review/p04-review.md
- [ ] **APPROVE P4** | by: ________ | date: ____-__-__ <!-- gate:P4.review.1.approve -->
- [x] **REQUEST CHANGES on P4** (write what to change in notes) | by: Hoalt | date: 2026-12-15 | via: chat | quote: "P4.review.1.changes + P4.authorize.2, sửa 3 test âm tính, chạy lại 16 test" | notes: OCR P04-1: negative attribute tests pass vacuously <!-- gate:P4.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P4** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P4.review.1.commit -->

## P4 · Effects on every signed-in surface · authorization (attempt 2)
Scope: apps/web/src/routes/_layout.tsx, apps/web/src/components/effects/**, apps/web/src/components/settings/settings-shell.tsx, apps/web/src/components/settings/settings-header.tsx
- [x] **AUTHORIZE the agent to start P4** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "P4.review.1.changes + P4.authorize.2, sửa 3 test âm tính, chạy lại 16 test" <!-- gate:P4.authorize.2 -->

## P4 · Effects on every signed-in surface · review round 2
Report: execution/p04.md · diff: review/p04-diff.md · code review: review/p04-review.md
- [x] **APPROVE P4** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "review xong rồi Approve P4" <!-- gate:P4.review.2.approve -->
- [ ] **REQUEST CHANGES on P4** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P4.review.2.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P4** (optional: leave unticked to commit yourself) | by: Hoalt | date: 2026-12-15 | via: chat | quote: "P4.review.2.commit" <!-- gate:P4.review.2.commit -->

## P5 · Built-in default-off enablement · review round 1
Report: execution/p05.md · diff: review/p05-diff.md · code review: review/p05-review.md
- [ ] **APPROVE P5** | by: ________ | date: ____-__-__ <!-- gate:P5.review.1.approve -->
- [x] **REQUEST CHANGES on P5** (write what to change in notes) | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Sửa fix rồi approve p5" | notes: Fix the 4 OCR/ponytail findings, then approve <!-- gate:P5.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P5** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P5.review.1.commit -->

## P5 · Built-in default-off enablement · authorization (attempt 2)
Scope: packages/plugin-loader/src/official/official-plugins.ts, apps/api/src/plugin-host/**, tests/api/plugin-host/**, apps/docs/core/plugins/index.mdx
- [x] **AUTHORIZE the agent to start P5** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Setup như built in chuẩn là đc" <!-- gate:P5.authorize.2 -->

## P5 · Built-in default-off enablement · review round 2
Report: execution/p05.md · diff: review/p05-diff.md · code review: review/p05-review.md
- [x] **APPROVE P5** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Sửa fix rồi approve p5" <!-- gate:P5.review.2.approve -->
- [ ] **REQUEST CHANGES on P5** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P5.review.2.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P5** (optional: leave unticked to commit yourself) | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Approve p5, commit P5" <!-- gate:P5.review.2.commit -->

## P3 · Christmas effect pack and shipping · review round 1
Report: execution/p03.md · diff: review/p03-diff.md · code review: review/p03-review.md
- [ ] **APPROVE P3** | by: ________ | date: ____-__-__ <!-- gate:P3.review.1.approve -->
- [x] **REQUEST CHANGES on P3** (write what to change in notes) | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Sửa P3-1 + P3-2 ngay" | notes: OCR/ponytail round 1: snow animates background-position not transform (full-viewport repaint, no parallax); no test resolves the declared i18n keys. P3-3 (header Santa overlap) stays open for S4. <!-- gate:P3.review.1.changes -->
- [ ] **ALLOW THE AGENT TO COMMIT P3** (optional: leave unticked to commit yourself) | by: ________ | date: ____-__-__ <!-- gate:P3.review.1.commit -->

## P3 · Christmas effect pack and shipping · authorization (attempt 2)
Scope: plugins/christmas/**, packages/plugin-loader/src/official/**, apps/api/package.json, Dockerfile.kaneo, apps/docs/core/plugins/reference.mdx, pnpm-lock.yaml
- [x] **AUTHORIZE the agent to start P3** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Sửa P3-1 + P3-2 ngay" <!-- gate:P3.authorize.2 -->

## P3 · Christmas effect pack and shipping · review round 2
Report: execution/p03.md · diff: review/p03-diff.md · code review: review/p03-review.md
- [x] **APPROVE P3** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "approve P3" <!-- gate:P3.review.2.approve -->
- [ ] **REQUEST CHANGES on P3** (write what to change in notes) | by: ________ | date: ____-__-__ | notes: ________ <!-- gate:P3.review.2.changes -->
- [x] **ALLOW THE AGENT TO COMMIT P3** (optional: leave unticked to commit yourself) | by: Hoalt | date: 2026-12-15 | via: chat | quote: "cho commit P3" <!-- gate:P3.review.2.commit -->
