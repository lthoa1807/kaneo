# UI Specification: improve-ux-portal

Version: 1 | Status: DRAFT | Visual source: `design/prototype/index.html` (approved PR-01).

## 1. Layout

```
shell (existing app shell, sidebar)
└── main
    ├── page head: h1 "My requests" | subheading (project name, project scope only)
    ├── overview: donut + legend (filters) + finished row
    ├── toolbar (staff only): search | project filter
    ├── list: column header row + rows
    └── detail screen (replaces the list): badge · stepper · body · activity · tasks · action row
```

- One `h1` per screen. The project name is a subheading, never the `h1`.
- The donut and legend sit above the list on every portal; the legend is the filter and keeps counts.
- The staff queue adds the toolbar between overview and list; the guest portal has no toolbar.
- Detail is a screen, not a dialog; it replaces the list region and moves focus to its `h1`.

## 2. List

| Surface | Columns | Grid template (≥861 px) |
|---|---|---|
| Guest | Request · Updated · Status · Tags · Project (5) | `minmax(0,1.35fr) 7rem 10.5rem 7rem 7.5rem` |
| Staff | Request · Project · Updated · Status · Assignee · Tags (6) | `minmax(0,1.35fr) 7rem 5rem 10.5rem 7rem 7.5rem` |

- ≤860 px both lists stack: title + status on the first line, then meta (updated, project), then assignee, then tags. Column headers are hidden in the stacked layout **and** each stacked cell repeats its label in text, so the header may be `aria-hidden` there only.
- Request cell: number + title on one line (title wraps to two lines max, full text in `title`), no ellipsis on the row identity.
- Status cell: existing `IntakeStatusBadge`; the widest guest label **Awaiting confirmation** must fit the 10.5 rem cell (measured 168 px inside 200 px; the old "Awaiting your confirmation" was 202 px and overflowed).
- Assignee cell: staff only, text ("Unassigned" when empty), never a colour-only chip.
- Tags: existing text chips.
- Rows are links (`<a>`), 44 px minimum height, hover/focus ring preserved; per-row menu is unchanged.

## 3. Overview (donut + legend)

- Donut: three ring groups only — *Waiting for review* (`new`), *In progress* (`approved` + `in_progress` + `needs_revision`), *Awaiting confirmation* (`delivered`); centre = open total.
- Legend rows are buttons with `aria-pressed` and an accessible name that includes the count; keyboard operable; `All requests` row included.
- **Completed or declined** row sits after a separator: hollow swatch, count, no percentage, not part of the ring. Server data: `group=finished` (`confirmed` + `rejected`) and a `finished` count.
- Counts come from one aggregate; they never depend on pagination or the selected group.
- Legend uses two columns at ≤639 px; group names wrap rather than clip.

## 4. Detail

- Header: back link, `h1` title (wraps), badge, stepper.
- Stepper: `<ol>`, one `aria-current="step"`, timestamps; terminal states keep the last step current; rejected renders the terminal branch; at ≤639 px it stacks vertically.
- Body: description, then activity (existing `IntakeActivityList`), then linked tasks for staff (existing section, per-task state + progress).
- Action row: rendered from `TRANSITIONS` (FR-12). Buttons: `Approve`, `Decline` (note dialog), `Start work`, `Attach task`, `Deliver`, guest-side `Confirm delivery`, `Need feedback` (note dialog). Absent — not disabled — when illegal.
- Assignment block: staff + `triaged` only. Label "Assigned to", select with *Unassigned* + options (member: self only). Saving shows a pending state; the value only changes on success.
- Read-only note (viewer): plain text above the overview, visible at 375 px.

## 5. States and components

| Element | Component | States |
|---|---|---|
| Status | `components/intake/intake-status-badge.tsx` | 8 statuses, one label each |
| Stepper | `intake-stepper.tsx` | per status, terminal, rejected branch |
| Overview | `intake-summary.tsx` | populated · loading skeleton · counts unavailable (dash) |
| List | `guest-request-list.tsx`, `intake-request-list.tsx` | rows · skeleton · first visit · group empty · filter no-match |
| Dialog | `ui/dialog.tsx` (Base UI) | open · pending · field error |
| Note dialog | `request-note-dialog.tsx` | empty note error · pending |
| Form | `intake-request-form-modal.tsx` | placeholder + hint · field error · pending |
| Assignee | new `intake-assignee-select.tsx` | unassigned · self · other (owner) · pending · error |
| Shell | `guest-portal-layout.tsx` | bubble nav (guest) · sidebar (staff) · read-only note |

- Skeleton geometry matches the final summary/rows within 4 px; the skeleton is a list of rows, never a spinner.
- Empty states are separate blocks (`EmptyState` pattern already used), never rendered under a populated list.

## 6. Tokens and theme

- Reuse existing tokens: surface, muted, border, accent, destructive, success. **No new palette values.**
- Dark theme is a first-class target: every new element (finished row, assignee select, read-only note) must be checked in both themes.
- Contrast fix (FR-08): the staff detail header tab link uses an existing foreground token that reaches 4.5:1 in both themes; no one-off colour.
- Icons come from the existing set; decorative icons `aria-hidden`.

## 7. Measurements

| Item | Value |
|---|---|
| Breakpoints | 860 px (list stack), 639 px (legend 2 cols, stepper vertical) |
| Verified widths | 1346 px desktop, 375 px, 320 px |
| Touch target | ≥44×44 px (`pointer: coarse`), ≥24 px otherwise |
| Dialog height | `max-height: 100dvh`, fixed header/footer, scrolling body |
| Status cell | 10.5 rem; longest label must fit (see §2) |
| Skeleton Δ | ≤4 px vs final |

## 8. Out of scope (visual)

No grid/card queue view, no stage accordions, no new chart type, no icon redesign, no typography scale change, no second mobile route.

## 9. Implementation notes for S3

- `group=finished` + `finished` count are API additions; the UI must render a dash when the count is unavailable, never `0`.
- `assignee` is additive on the request response; guest responses must not include it.
- New i18n keys: finished row + its empty state, assignee labels/errors, read-only note, conflict/permission/not-found copy where missing.
- `IntakeStatusBadge` stays the single source of status labels; the stepper reads the same `i18n` keys.
