# P3 browser check - staff detail

Run: 2026-11-29, local dev stack (`@kaneo/api` + `@kaneo/web`, Postgres `kaneo-dev-pg`),
branch `feature/improve-ux-portal` at `1b01855c` plus the uncommitted P3 changes.
Accounts and ids from
`docs/feature-development/guest-request-tracking/review/e2e-runbook.md`
(`finalqa-staff@test.local`, `finalqa-guest@test.local`); dev data only.
Driver: `agent-browser`, one session per role. Screenshots (not committed):
`/tmp/opencode/kaneo-dev/p3-{delivered,feedback}.png`.

Requests used: `REQ-2` (`eqm6j3…`, completed, one revision note, one confirmation)
and `REQ-4` (`jj4sax…`, delivered, one linked task in `To Do`).

## Staff detail

| Check | Result |
|---|---|
| Requester row | "Requested by Final QA Guest" + `Guest` badge (AC-16) |
| Guest note label | "Guest sent feedback: The toggle is missing on mobile, …" (AC-17) |
| Staff rows | "You received/started/delivered …"; the guest's own rows read "Guest created/completed …" |
| One confirmation | Activity API returns 8 items; the DB holds both `status_changed→confirmed` and `confirmed`, the trail shows one line (AC-18) |
| Linked tasks | "Linked tasks … 0 of 1 tasks done", row "FQP-6 · Show invoice PDF in the portal" + `To Do` badge from the project columns (AC-19) |
| Delivered request | No Approve/Decline/Attach/Deliver button, notice "Waiting for the guest. …" (AC-39) |
| Header progress bar | Hidden for staff; the count lives in the linked-tasks heading (prototype) |

Guest detail (regression, AC-16): no requester row, no linked tasks, header progress
bar still present, activity still reads "You created … / Team received …".

## Activity API, checked against the database

```
DB:   confirmed:confirmed, status_changed:confirmed, status_changed:delivered, …
API:  confirmed:confirmed, status_changed:delivered, status_changed:in_progress,
      status_changed:needs_revision, status_changed:delivered, status_changed:in_progress,
      status_changed:approved, created:
```

## Not verified

- Viewer variant of the notice (`waitingForGuestViewer`): no viewer account in the dev
  data; covered by `staff-request-detail.test.tsx` instead.
- Light theme: screenshots are dark; the new row uses the same tokens as the rest.
