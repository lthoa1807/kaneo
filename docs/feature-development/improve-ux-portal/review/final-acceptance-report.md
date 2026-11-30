# Final Acceptance Report: improve-ux-portal

Prepared at S6 Final QA on 2026-11-30. Branch `feature/improve-ux-portal`, head
`5be45d1b` (Fork CI `46429346880`, `pull_request`, success).

## Phase summary

| Phase | Status | Commit |
|---|---|---|
| P1 Copy, states and one current step | APPROVED | `d734ca18` |
| P2 Mobile and keyboard reachability | APPROVED | `1b01855c` |
| P3 Staff context and lifecycle actions | APPROVED | `b9147224` |
| P4 Heading, finished filter, staff queue | APPROVED | `f1417eee` |
| P5 Assignee | APPROVED | `8a13bb76` |
| P6 Read-only staff scope | APPROVED | `9017f246` |
| P7 Route guard and shell accessibility | APPROVED | `f57874aa` (+ `183e8c11` typecheck fix) |

## Overall testing

| Type | Result | Notes |
|---|---|---|
| Unit / component | pass | Per phase: 133 web tests across intake, project views and settings routes at the P7 check; at S6 the 16 intake test files (117 tests) pass locally, including the new `intake-summary.test.tsx` that pins the skeleton to the legend markup. |
| Integration (API) | pass | GitHub Actions Fork CI, 4 API integration shards on `5be45d1b` (run `46429346880`). At S6, `intake-list-and-detail`, `intake-assignee` and `intake-viewer-scope` also passed locally against the test database (30 tests), including guest newest-first / staff longest-waiting-first ordering. |
| Regression | pass | Full `vp check` on every `wf commit` (4951 files formatted, 0 warnings), `i18n:check` in sync (22 locales), CI lint + typecheck + build. |
| End-to-End (real browser, dev app) | pass | 2026-11-30 browser pass at 1280×800, 375×812, 320×568, light and dark: guest list/detail/dialog, staff queue/detail, routes `/members` and workspace settings. Numbers below. |
| Security | pass | The P7 guard is navigation-only; authorization stays in the API (`requireWorkspacePermission`, project access) and is covered by the integration shards. `RequestUnavailable` renders no request data, so a foreign request URL leaks nothing. No secrets, no widened logging. |

## Acceptance criteria

| ID | Result | Evidence |
|---|---|---|
| AC-01 | met | S6 browser 320×568: Send `472–508`, Cancel `516–552` inside the dialog, dialog and document do not scroll; 375×812: Send `716–752`, Cancel `760–796`. Same as `execution/p02.md`. |
| AC-02 | met | S6 browser 375/320: 4 rows, 72–92 px tall (`min-h-11`), titles not clipped, status badge and "Received 2 days ago" present, no horizontal scroll. |
| AC-03 | met | S6 browser: route focuses the `h1`, first Tab lands on the detail action with a visible ring, stepper inside the viewport, exactly one `aria-current="step"`. |
| AC-04 | met | S6 axe-core 4.10.2 (`scrollable-region-focusable` + region + contrast + names + heading order): 0 violations on guest detail at 320 and 1280, light and dark; no horizontal scroll at 320/375. P2 could not run axe (no engine available then); this closes it. |
| AC-05–08 | met | `execution/p06.md` plus the API integration shards: viewer list scoped to accessible projects, no triage/deliver/attach/assign control, direct transition refused, guest isolation covered by test. |
| AC-09–14 | met | `execution/p01.md`: invalidation paths, empty-field naming, 409 copy with reload, first-visit portal, per-group empty state, legend with zero counts. |
| AC-15 | met | Fixed at S6 after the first S6 pass measured a 249 vs 215 px desktop summary: the loading skeleton now renders the legend's own `ul`/`li` markup (`intake-summary.tsx`), so both states are **215 px at 1280** and **361 px at 375** (criterion ≤ 4 px). Ordering fixed for the guest list: it now returns open requests newest-first, so a request the guest just submitted is the first row of its group (verified in the dev app: `REQ-5 · now` above `REQ-4 · 2 days ago`), finished requests last; the staff queue keeps longest-waiting-first. Covered by `intake-summary.test.tsx` (skeleton and legend share the same six `li`) and the updated integration test (guest newest-first, staff unchanged). Committed as `5be45d1b`; Fork CI `46429346880` passed. |
| AC-16–19 | met | `execution/p03.md`: requester only on staff detail, guest note labelled, one activity entry per approval, linked tasks section with state and progress. |
| AC-20, AC-21 | met | `execution/p07.md` plus S6 re-check: guest on `/members` and `/dashboard/settings/workspace/general` lands on My requests; `//requests/doesnotexist…` renders "This request is not available" with the return action and no data. |
| AC-22–25 | met | `execution/p01.md`: one `aria-current="step"` matching the chip (re-confirmed at S6: "Awaiting confirmation"), revision and rejected branches, delivered copy, `i18n:check` in sync. |
| AC-26, AC-27 | met | S6 axe: `region` = 0 on guest list, guest detail, staff list, staff detail (light + dark, 375 and 1280). Rendered `oklch()` colours measured through a canvas: header tabs 13.88–15.96:1 in both themes (axe reports 0 nodes for `color-contrast` because it cannot parse `oklch()`). |
| AC-28, AC-29 | met (geometry) | `execution/p04.md`: scope line renders only for the project-scoped portal, `truncate` + `title` keep the full name for AT. S6 confirms the DOM (`truncate` class and `title` equal to the full scope text); dev data has no long project name to clip. |
| AC-30–34, AC-36 | met | `execution/p04.md`: finished count always listed, filter returns `confirmed` + `rejected`, donut excludes finished, finished rows carry Completed/Declined, finished-only guest sees the list, search narrows and states no match, legend matches the API groups. |
| AC-35 | met | `execution/p04.md`: header and row agree, columns collapse below 860 px (S6: 375 px renders no column header, rows carry inline labels, no horizontal scroll). Assignee column added in P5. |
| AC-37 | met (geometry only) | `execution/p04.md` + S6: `scrollWidth == innerWidth` at 375 and 320 px, pagination caps a page at 20 rows. No 100-request fixture exists in the dev database, so the 100+ density itself is unverified. |
| AC-38–40 | met | `execution/p03.md`: rendered actions equal the legal `manage` transitions, delivered hides triage actions, attach only for approved/in progress/needs revision. |
| AC-41–46 | met | `execution/p05.md`: owner/member/viewer assignment rules and API refusal, control only on `triaged`, status untouched, staff queue assignee column, one activity entry per reassignment, additive nullable migration. |
| AC-47 | met | `execution/p04.md` + `execution/p05.md`; `openapi:check` runs in Fork CI and passed on the final head. Locally the check cannot run: it builds `@kaneo/api^...` and `tsc` 7 dies with the known `execve` trap on this box. |

## Documentation

`apps/docs/core/functional/guest-requests.mdx` was updated at S6 to match the
shipped UI (uncommitted):

- Group and action names now read **Needs review**, **Completed or declined**,
  **Awaiting confirmation**, **Need feedback** and **Mark reviewed**, matching the
  prototype and `i18n/en-US.json`.
- The request assignee (P5) is documented: the picker appears once a request is
  marked reviewed and before approval, owners/admins can pick any member, a
  member can take the request themselves, and the queue shows an Assignee
  column.

No README, config or migration documentation change is needed (the migration is
additive and nullable).

## Git history

- Every phase has exactly one commit on the branch, listed above; P7 also has
  the small `183e8c11` typecheck fix that makes CI green.
- Files outside the phase scope: the 20–22 `i18n/*.json` locale files in
  P1/P3/P4. They are the shared locale files that must receive every new key;
  P7's scope now includes `i18n/**`. No code outside scope.
- S6 fix commit `5be45d1b` on top of `183e8c11`:
  `list-intake-requests.ts` (guest ordering), `intake-summary.tsx` +
  `intake-summary.test.tsx` (skeleton),
  `intake-list-and-detail.test.ts` (order assertions),
  `guest-requests.mdx` (docs). Fork CI `46429346880` passed on this head.

## Outstanding issues and risks

1. **`status as never`** in `list-intake-requests.ts:L124` is still there (the
   ponytail "nice to have" and the OCR low finding). The value comes from the
   Zod query schema, so nothing misbehaves today.
2. **P5-F5** (removing a member leaves `assignee_id`) and **P6-F3** (route
   descriptions in `apps/api/src/intake/index.ts` and `docs/openapi.json` do not
   mention viewers) remain open, outside every approved phase.
3. **axe and `oklch()`**: axe cannot evaluate the theme colours, so contrast is
   proven by the manual canvas measurement. Re-run the same screens after an axe
   upgrade.
4. **No 100-request fixture** in dev data, so AC-37 is geometry-only.

## Reviews

- `review/g4-ponytail.md` — quality review of the whole branch: 2 must fix
  (AC-15 skeleton height, AC-15 ordering; both fixed at S6), 1 should fix (docs;
  fixed at S6), 1 nice to have (the `as never` status cast; not fixed).
- `review/g4-ocr.json` — OCR delegation-mode checklist: 1 low finding (the same
  cast), 1 accepted note (English server error literals), the rest clean
  (transaction + row lock on assignment, no XSS/eval, no secrets, guest scoping).
- `review/evidence/g4-ac15-skeleton-height.png` and
  `review/evidence/g4-ac15-ordering.png` — the two AC-15 screenshots after the
  fix (also in `review/gate-G4.md`).

## Recommendation

**Ready for G4.** Every functional criterion passes; the two AC-15 misses and the
docs drift from the review are fixed on the green head `5be45d1b`, and the two
"must fix" items are gone. The remaining items are one nice-to-have cast and two
out-of-scope notes. The PR is ready when the owner decides to open it.
