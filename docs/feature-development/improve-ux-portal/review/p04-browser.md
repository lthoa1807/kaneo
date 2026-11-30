# P4 browser check - heading, finished filter, staff queue

Run: 2026-11-30, local dev stack (`@kaneo/api` + `@kaneo/web`, Postgres `kaneo-dev-pg`),
branch `feature/improve-ux-portal` at `b9147224` plus the uncommitted P4 changes.
Accounts and ids from
`docs/feature-development/guest-request-tracking/review/e2e-runbook.md`
(`finalqa-staff@test.local`, `finalqa-member@test.local`, `finalqa-guest@test.local`);
dev data only. Driver: `agent-browser`, one session per role.

Workspace `7MHHRlRPU2vLDk5OmWe0dxFGXmZpZYAh`, project `rvok162ahynkxtxs6z8iug5s`
("Final QA Portal") with 4 requests: `REQ-1`/`REQ-2` confirmed (completed),
`REQ-3` rejected, `REQ-4` delivered with 0/1 tasks. The finished scope is therefore
3 requests, and every open group is 1 at most.

Screenshots (not committed): `/tmp/opencode/p04-staff-desktop.png`,
`/tmp/opencode/p04-staff-320.png`, `/tmp/opencode/p04-guest-375.png`.

## Staff queue (project scope)

| Check | Result |
|---|---|
| Overview rows | Needs review · In progress · Awaiting guest · **Completed or declined** with `3` and a hollow swatch, no percentage (AC-30, AC-31) |
| Legend accessible name | "Completed or declined: 3 requests" (`aria-pressed` on the button) |
| Group filter | Selecting finished returns `REQ-1`/`REQ-2` as `Completed` and `REQ-3` as `Declined`; no open-group label on a finished row (AC-32) |
| Columns | Request (title, `REQ-n`, requester + task progress) · Project · Updated · Status; no assignee/tags column (P5 / tags dropped by the user) (AC-35) |
| Search by title | `invoice` narrows to the matching row; the API receives `q` after the typing pause |
| Search by requester | `final qa guest` returns all 4 requests (the creator is `Final QA Guest`), proving the search reaches the creator name, not only the title (AC-34) |
| No match | `zzz` shows the no-match message, not the empty-state copy (AC-34) |
| Project filter | Workspace-wide queue admits a project select; the project-scoped queue hides it |
| Pagination | 20 per page, Prev/Next disabled at the ends; the dev data (4 rows) cannot show a second page |

## Workspace-wide queue

Same four columns with a Project column value per row, requester per row, and the
project select present. The all-projects queue claims no project in any heading
(AC-28 is guest-side, but the same component is reused).

## Guest portal

| Check | Result |
|---|---|
| Project subheading | "Final QA Portal · 4 requests" under "My requests"; plain project name when `counts.all = 0`; no project on the all-projects portal (AC-28) |
| Finished rows | Rendered as `Completed`/`Declined`; the overview keeps the finished row visible (AC-30, AC-32) |
| Donut/percentages | Unchanged and finished-free; the finished row is outside the ring (AC-31) |
| Only-finished guest | `finalqa-guest` still sees the list and overview, never the first-visit screen (AC-33) |

## Narrow viewports (AC-29, AC-37)

Measured in the browser with `document.documentElement.scrollWidth - window.innerWidth`:

- 375 px staff queue: `0` (no horizontal scroll).
- 320 px staff queue: `0`; rows stack to title + status + meta (project, updated, requester).
- 375 px guest portal (long project name `Final QA Portal`): subheading truncates
  with the full name in `title`, so assistive tech and hover keep it (AC-29).

The 100+ row case (AC-37) has no 100-row fixture in the dev database; the check is
geometry on the 4-row queue plus the component test's stacked markup. Pagination
serves 20 at a time, so the row count does not change the layout. Recorded as a
limit rather than a pass with 100 rows.

## API spot checks (curl, same session cookie)

- `GET …/intake/requests?group=finished` → 3 items, ordering unchanged.
- `GET …/intake/requests?q=%25` → empty (a literal `%` no longer matches everything).
- `GET …/intake/requests?pageSize=1` → `total` stays 4 while `items` is 1.

## Not verified

- 100+ request project: no fixture; geometry checked at 4 rows and 375/320 px.
- Light theme: screenshots are dark; the new toolbar and columns use the same tokens
  as the shipped list.
- Assignee and tags columns: intentionally absent in P4 (P5 adds assignee; the user
  dropped tags).
