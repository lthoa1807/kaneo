# Gate G4: Final acceptance
Feature: improve-ux-portal | Prepared on 2026-11-30 | Version: 2

**Review:** `review/final-acceptance-report.md`

**Summary:** P1–P7 are approved and committed on `feature/improve-ux-portal`;
the branch head `5be45d1b` passes Fork CI (lint, i18n, openapi, typecheck, build,
4 API integration shards, run `46429346880`). S6 re-ran the checks that earlier
phases deferred: a real-browser pass at 1280/375/320 px in light and dark and
axe-core 4.10.2 with 0 violations on the guest list/detail and the staff
queue/detail.

The two AC-15 misses found in the first S6 pass are fixed in `5be45d1b`,
following the prototype and the plan:

- **Skeleton height:** the loading card now renders the legend's own `ul`/`li`
  markup, so it is **215 px while loading and 215 px with data at 1280 px**
  (was 249 vs 215); at 375 px, 361 vs 361.
- **Ordering:** the guest list now returns open requests **newest first**, so a
  request the guest just created is the first row of its group, as AC-15 and
  `design/user-flow.md` say; finished requests stay at the end. The staff queue
  keeps the plan's "existing ordering" (longest wait first), so what staff see
  first does not change.
- **Docs drift:** `apps/docs/core/functional/guest-requests.mdx` now uses the
  shipped labels (Needs review, Completed or declined, Awaiting confirmation,
  Need feedback, Mark reviewed) and documents the request assignee.

**Open points:**
- **P5-F5** (member removal leaves `assignee_id`) and **P6-F3** (intake route
  descriptions do not mention viewers) stay open outside every phase scope.
- **Nice to have not fixed:** `status as never` in
  `list-intake-requests.ts:L124` (OCR low finding too); the value comes from the
  Zod schema, so nothing misbehaves today.
- Reviews: `review/g4-ponytail.md` (2 must fix, 1 should fix, 1 nice to have)
  and `review/g4-ocr.json` (1 low finding, rest clean).

## Evidence

**AC-15 (a) — skeleton height.** Guest overview at 1280 px: the skeleton card
while loading vs the same card with data. Section height measured in the dev app:
**215 px vs 215 px → Δ 0 px** (criterion ≤ 4 px). At 375 px: 361 vs 361.

![AC-15 skeleton vs loaded summary](evidence/g4-ac15-skeleton-height.png)

**AC-15 (b) — ordering.** The guest submitted a request from the portal; it is
the **first row** of the open group (`REQ-5 · now` above `REQ-4 · 2 days ago`),
with finished requests at the end.

![AC-15 ordering](evidence/g4-ac15-ordering.png)

Screenshots from the dev app (dark theme, 1280×900). The request created for the
ordering check was deleted from the dev database afterwards.

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to S7 Close, where the PR and merge are the owner's decision.
Refuse = tell the agent what to change.)
