# Design Decisions

Phase 07.2 — 2026-11-29
Inputs: approved `improvement-proposals.md`, `apps/web/src/index.css`
(tokens), `apps/web/src/components/ui/*`, business constraints. Themes were
not loaded wholesale; no new dependency, no redesign of untouched surfaces.

## Direction

Keep Kaneo's neutral, low-chrome language: one accent (primary = neutral-800),
muted surfaces, 0.625rem radius, status conveyed by text + badge. **Existing
components stay as they are** — the donut summary, the stepper, the badges and
the staff layout are kept, not replaced. The work is limited to the surfaces
the findings name; there is no new visual concept, no illustration, no motion
beyond existing transitions.

## Navigation: one shell, three menus

The prototype is **not** one menu for everybody. The sidebar, the page title and
the available actions change per persona, while the components and the visual
language stay the same:

| Persona | Sidebar | Page | Actions |
|---|---|---|---|
| Guest | My requests only (no Members, no Projects, no Settings) | "My requests" + overview donut + own requests | New request, confirm, send feedback |
| Member (manager) | Search, Overview, Inbox, My tasks, **Intake**, Members, Projects | "Intake" + donut/legend + queue toolbar + flat list with assignee | triage, deliver, attach task, assign self |
| Viewer | same staff sidebar, Intake included | "Intake", read-only note | none (no buttons rendered) |
| Admin (owner) | same staff sidebar | "Intake", project filter on All projects | same as member, across projects, plus assigning any member |

Only the content of each page differs by role; a shared component renders the
same row, badge and stepper in all four.

## Decisions per proposal

| # | Decision |
|---|---|
| IMP-01 | Dialog becomes a Base UI sheet-style dialog: `max-height: 100dvh`, header/footer fixed, body `overflow-y-auto`, footer inside the viewport at ≥320×568. List keeps the table only ≥640 px; below, each request is a two-line block (title, then project · updated · status). Scroll wrapper gets `tabindex="0"` + `aria-label` + `focus-visible` ring. |
| IMP-02 | Viewer scope is a server decision: `intakeRequest:read` without `manage` lists and reads requests in accessible projects. Detail hides all actions; no change to guest ownership scope. Sidebar shows Intake for staff identities regardless of `manage`. |
| IMP-03 | Mutations invalidate `intake request`, `list`, `counts`, `activity` query keys on success. Forms validate on submit (`aria-invalid`, message under field); the primary button stays enabled unless the request is in flight (spinner + `aria-busy`). Conflict toast includes the current status from the 409 payload. |
| IMP-04 | The summary keeps the existing donut + legend (the legend is the filter control, as today); only the empty copy, the per-stage lines and the skeleton change. Every staff stage renders with count; per-stage empty line. Guest groups keep copy naming the group and the next step. Empty portal: one sentence ("A request is a job you ask the team to do…") + New request. Skeleton matches summary row height (72 px desktop / 84 px mobile). Created request sorts first inside its group (server order: updated desc, new id on top). |
| IMP-05 | Staff detail gains a requester row (avatar initials + name + role Badge). Activity uses audience-specific copy: guest note → "Guest feedback", staff note → "You"/"Team". One activity entry per transition. Linked tasks is its own `<section>` with a `n of m done` summary and per-task state badge. |
| IMP-06 | Guests hitting `/members` or workspace settings redirect to `/my-requests`; no settings shell renders for `kind=guest`. Denied/not-found keeps 404 status and shows "This page isn't available" + "Back to My requests" (guests) or "Back to intake" (staff). |
| IMP-07 | One vocabulary: `confirmed` = "Completed" in chip, stepper and activity; `rejected` = "Declined". Stepper marks the terminal step current (`aria-current="step"`) for confirmed; rejected renders the branch without a current step. |
| IMP-08 | Shell: auxiliary footer content inside `<footer>`; theme toggle label inside its control; staff detail tab link uses `text-foreground`/`text-muted-foreground` pairs that pass 4.5:1 in both themes. The prototype carries a Dark theme switch using the app's `.dark` pairs so the palette can be reviewed, not just described. |
| IMP-09 | Project-scoped portal heading: `h1` "My requests", subheading line with project name (link to project portal) and `aria-label` on the long-name truncation. Workspace-wide portal shows no project line. |
| IMP-10 | The legend keeps the donut for open work and adds a separated **Completed or declined** filter row (hollow swatch, count, no percentage). Selecting it filters to `confirmed` + `rejected`; server adds `group=finished` and a `finished` count. No second route. |
| IMP-11 | The staff queue reuses the guest overview and flat list, adding an **Assignee** column (request, project, updated, status, assignee, tags), ordered needs-review first. Toolbar: search (title, requester or tag, `type="search"`, named) and project filter on the same query. Counts stay in the legend, which filters by API group. Columns collapse to title/status/meta at ≤860 px. Filter/search are per visit. |
| IMP-12 | The action row is derived from the lifecycle map: `new`/`triaged` → Approve, Decline (note required); `approved`/`in_progress`/`needs_revision` → Attach task, Deliver; `delivered` → no actions plus a note naming who is awaited. The server stays the guard; the UI stops offering a 409. |
| IMP-13 | Fourth persona (Admin/owner): same queue and project filter defaulting to All projects; the staff list gains an Assignee column, and the Reviewed (`triaged`) status carries the assignment control. Member picker = self only, owner = any member; hidden after review. Needs `intake_request.assignee_id` (nullable) + `PATCH /intake/requests/:id/assignee`; assignment never changes status or who may confirm. |
| Nav | Guest sidebar = My requests only; staff sidebar = Search, Overview, Inbox, My tasks, Intake, Members, Projects; viewer = staff sidebar with Intake and no actions; admin = staff sidebar with All projects. Titles: "My requests" for guests, "Intake" for staff. |

## States to design for (all surfaces)

- default, hover, focus-visible, active, disabled, in-flight (spinner),
  loading (skeleton), empty (scope/group/filter/stage), success, error
  (field-level and page-level), conflict (409).

## Tokens and components (reuse only)

- Colour: `--background`, `--foreground`, `--muted`, `--muted-foreground`,
  `--primary`, `--border`, existing status badge colours.
- Radius: `--radius` (0.625rem); spacing scale already in Tailwind.
- Components: `Button`, `Badge`, `Dialog` (Base UI), `Skeleton`, `Separator`,
  `Card`, `Tabs` — no new primitives.
- Copy: `intake:*` i18n keys; new keys for stage/empty copy and requester.

## Accessibility rules for the prototype

- Landmarks: `header`/`main`/`footer`; one `h1`.
- Filters are `<button aria-pressed>`; counts inside the accessible name.
- Stepper `<ol>` with `aria-current="step"`.
- Dialog: labelled, focus trapped, Esc closes, footer reachable.
- Targets ≥44 px at 375 px; no horizontal scroll; focus ring visible.

## Out of scope

Mobile app, Telegram/email copy, billing, any backend behaviour beyond the
viewer scope decision in IMP-02.
