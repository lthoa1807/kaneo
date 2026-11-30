# P1 Brief — Copy, states and one current step (UX-03/04/07)

Scope: `i18n/en-US.json`, `apps/web/src/components/intake/**`, `apps/web/src/hooks/queries/intake/**`
Base SHA: `76ddb778`

## Objective
Every action gives feedback, every empty/loading state names its scope, and each status has one name and exactly one current step.

## Tasks
1. Form: title placeholder + hint, validation on attempt (no disabled primary button), `aria-invalid` + `aria-describedby`, focus to the invalid field, pending state, duplicate submit blocked.
2. Guest conflict (409): message naming the request's current status + reload action; success invalidates detail/list/counts/activity.
3. Empty states: first visit vs group empty (named) vs no-match; summary hidden on first visit.
4. Counts: every legend group keeps a count including 0 (already true — verify), skeleton geometry unchanged.
5. Stepper: one `aria-current="step"` in every status; `confirmed` keeps the last step current; `rejected` branch unchanged.
6. i18n: `confirmed` = "Completed", `rejected` = "Declined" in chip, stepper and activity; guest `delivered` = "Awaiting confirmation" in `portal.group.awaiting`, `portal.bannerTitle`, `detail.stepper.awaiting`.

## Acceptance
AC-09 … AC-15, AC-22 … AC-25.

## Out of scope for P1 (carried forward)
- AC-15 ordering half ("a created request is the first row of its group") needs the API list ordering, which is P4 scope (`apps/api/src/intake/**`).
- First-visit copy beyond the portal block; staff queue empty states belong to P4.
