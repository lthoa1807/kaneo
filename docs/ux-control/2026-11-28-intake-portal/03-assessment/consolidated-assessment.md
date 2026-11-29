# Consolidated Assessment

Phase 06E — 2026-11-29
Inputs: `business-findings.md`, `usability-findings.md`,
`visual-findings.md`, `accessibility-findings.md`,
`00-context/business-constraints.md`. IDs stay stable; nothing deleted.

## Counts

| Severity | Count | IDs |
|---|---:|---|
| Critical | 0 | — |
| High | 3 | F-001, F-007, F-019 |
| Medium | 11 | F-002, F-003, F-004, F-006, F-008, F-009, F-011, F-015, F-020, F-021, F-022 |
| Low | 8 | F-005, F-010, F-012, F-013, F-014, F-016, F-017, F-018 |

22 findings from 28 scenarios: 22 pass/issue, 6 partial or blocked
(SC-V03 blocked — no staff role without intake read; SC-G08/G01/G10/G12 were
closed by the edge run after re-seeding; SC-G03/G11 measured via DOM).

### Added after the prototype review (2026-11-29)

Four findings come from the owner's annotations on the Phase 07 prototype.
They are new IDs, not edits to the 22 above; details in
`04-improvements/improvement-proposals.md` (IMP-10 … IMP-13).

| ID | Severity | Finding | Proposal |
|---|---|---|---|
| F-023 | Medium | The guest legend has no finished grouping, so `confirmed`/`rejected` requests are reachable only through "All" and are never counted | IMP-10 |
| F-024 | Medium | A 100+ request queue has no search, no project filter, no collapse and no alternative density; the staff queue is one long scroll | IMP-11 |
| F-025 | Medium | Staff detail renders Approve / Decline / Attach on every status, including "Awaiting guest", where the API refuses all three | IMP-12 |
| F-026 | Medium | No owner/admin view of the queue and no per-request assignee, so ownership of a request cannot be expressed | IMP-13 |

Counts with the additions: 26 findings — 3 High, 15 Medium, 8 Low, 0 Critical.
F-023 … F-026 are `validated` against the prototype DOM and the lifecycle map
in `apps/api/src/intake/controllers/transition-intake-request.ts`; F-026 also
against `intake_request` (no `assignee_id` column) in
`apps/api/src/database/schema.ts`.

## Dedupe / merge decisions

- **No merges.** Related pairs stay separate because the root cause differs:
  - F-006 (staff stage disappears) vs F-010 (guest group copy) — different screens and code paths.
  - F-002 (requester missing) vs F-003 (feedback actor mislabelled) — data vs copy.
  - F-004 (guest reaches settings) vs F-014 (bare Not Found) — surface exposure vs error recovery.
  - F-005 (Confirmed vs Completed) vs F-020 (missing aria-current) — copy vs ARIA state.
  - F-007 (mobile sheet unusable) vs F-019 (keyboard scroll) — layout constraint vs missing focus target.
- Overlaps recorded in `related`; accessibility keeps the standards, usability keeps the journey impact.

## The three High findings

1. **F-001 — a read-only staff role has no read-only intake view.**
   `intakeRequest:read` without `manage` is scoped to own requests, so the
   viewer sees an empty list, no sidebar entry, and "Not Found" on a valid
   request. The role the spec grants cannot do its only job.
2. **F-007 — a guest on a phone cannot submit a request.**
   The New request sheet is taller than the viewport and does not scroll; Send
   and Cancel are off-screen. Blocks the primary P01 task on the primary device
   class named in the spec (375 px).
3. **F-019 — request detail cannot be scrolled from the keyboard.**
   axe `scrollable-region-focusable` (serious) on every detail page; content
   below the fold (stepper, activity) is unreachable without a pointer.

## Validated / rejected

- All 22 are `validated` against rendered screens or axe output; two have no
  screenshot (F-003, F-013) and rely on captured text, F-018 on DOM
  measurements.
- No finding was rejected. No finding was merged.
- Unverified, recorded as an open question rather than a finding: the server
  rejection of a guest invitation with "all" project access (UI disables the
  option; forcing it would mutate real invitation data).

## Not covered (state, do not imply coverage)

- Screen reader run, 200% zoom, real touch device (emulated 375×812 only).
- Telegram/email notifications, mobile app, seat/billing behaviour (out of scope).
- SC-V03 (no staff role without intake read) and forced all-access invite.

## Recommended order for improvement (Phase 07)

1. F-007 + F-019 + F-015 — mobile form and detail reachability (one responsive pass).
2. F-001 — decide the viewer scope in API + nav; either grant project-wide read or remove the permission.
3. F-008 + F-009 + F-011 — action feedback and empty-state orientation.
4. F-002 + F-003 — staff context: requester and who said what.
5. F-004 + F-014 — close guest-only surface gaps and give denied pages a way out.
6. Remaining Medium/Low copy, spacing and step-state fixes.
