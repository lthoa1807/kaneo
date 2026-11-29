# Phase 07 — Improvement & Prototyping

- Phase: 07 (7.1 root cause & proposal; 7.2 design direction; 7.3 prototype;
  7.4 revision after review round 2; 7.5 revision after review round 3;
  7.6 revision after review round 4)
- Status: Completed — approved 2026-11-29
- Scope: 22 approved findings + 4 findings raised on the prototype (F-023 …
  F-026), 13 proposals, 1 prototype page
- Input artifacts: `03-assessment/consolidated-assessment.md`,
  `00-context/business-constraints.md`, `apps/web/src/index.css`
- Output artifacts:
  - `04-improvements/improvement-proposals.md` — **before/after format**
    (current state + evidence image → prototype + explanation)
  - `04-improvements/before-after/*.png` (18 images, the pairs)
  - `04-improvements/design-decisions.md`
  - `04-improvements/prototype/index.html` (PR-01, one static page, four
    personas, list ↔ detail)
  - `04-improvements/persona-flows.md` (step-by-step walkthrough) + `flow/`
    (28 images)
  - `04-improvements/validation-report.md`
  - `02-experience/evidence/prototype/*.png`
  - `03-assessment/axe/axe-proto-*.json`, `axe-proto-r2-*.json`
- Completed: 13 proposals with root cause/impact/risks/acceptance criteria;
  design direction; prototype rendered and measured at 1346×906, 375×812 and
  320×568.
- Key findings:
  - Round 1 feedback: keep the overview donut, and do not read the prototype as
    one shared menu. Both addressed — the donut + legend is kept unchanged, and
    the persona switch shows four different sidebars, titles and action sets.
  - Round 2 feedback: one screen per step; the empty state must be a real
    screen; "Show all" must work; the guest needs a way to see finished
    requests; staff actions must match the lifecycle; the owner view and
    assignment were missing; 114 rows need a steerable view. All seven are
    answered in `persona-flows.md` (table at the top) and implemented in the
    prototype.
  - Round 2 added F-023 … F-026 and IMP-10 … IMP-13. IMP-13 is the only item
    that needs a schema change (`intake_request.assignee_id`).
  - Round 3 feedback: show the prototype in dark mode; give request rows real
    columns (project, updated, status, tags); drop the grid and give staff the
    same donut + flat list as My requests; never show the empty block under a
    populated list; show the full activity trail. All five are in the prototype
    and in the dark section of `persona-flows.md`.
  - Round 4 feedback: shorten the long guest status; add a title placeholder
    and a focused hint; keep assignment off Awaiting guest; members may only
    assign themselves, the owner may assign anyone; add the assignee column.
    All five are in the prototype; IMP-13 now carries the permission rule.
  - The prototype passes axe with 0 violations on all changed screens, at
    1346×906 and 375×812, in light and dark; the dialog footer stays inside the
    viewport at 320×568.
  - The mobile blocker (F-007) and the keyboard scroll blocker (F-019) are
    structural: a fixed footer plus document scroll remove both.
  - Empty submit marks the field `aria-invalid`, shows a named inline message
    and keeps the dialog open.
- Evidence: `04-improvements/validation-report.md`, `before-after/`,
  `flow/`, `02-experience/evidence/prototype/`
- Unresolved questions:
  - IMP-02 viewer scope is still a product decision (widen read vs remove the
    permission); the prototype cannot express it.
  - IMP-08 contrast pair needs a real theme run in both themes.
  - IMP-13 assignment needs the owner's decision on the new column and on who
    may assign (member with `manage` vs admin only).
  - IMP-11 server-side search for 100+ rows: Phase 08 decision; the queue
    already pages at 20.
- Skipped/Deviations:
  - The 2026-11-29 session on the prototype (prototype + design decisions +
    validation report) ended `dismissed`; the presentation was rewritten as
    before/after and the gate re-opened.
  - Round 2 ran on the same artifacts; no new scenario or persona run was
    needed because the four findings are visible in the prototype and the
    lifecycle map.
  - Round 3 dropped the List / Grid switch from IMP-11 and replaced it with the
    shared overview + column list, so `flow-member-step1b-grid.png` is removed.
    The dark switch is a review control only, not a runtime setting.
  - Round 4 shows assignment only on the review screen. The queue column still
    carries the name after review, which is the state the owner asked for.
  - Hallmark not used for 7.2/7.3: its own rule forbids auditing or restyling
    an existing design unless the user asks; the repo's coss/Tailwind design
    system is the source of truth. Fallback recorded.
  - 7.2/7.3/7.4 done in one orchestrator context, not as separate agents.
  - Prototype is a single static page without a router or backend, so F-008
    (invalidation), F-014 (404 route) and F-022 (theme contrast) are spec-only.
  - Skeleton geometry (F-018) and the 409 conflict copy are specified but not
    rendered in the prototype.
  - "Attach task" is specified for approved / in progress / needs revision but
    the walkthrough jumps from Needs review to Awaiting guest, so no screenshot
    shows the attach state.
- Gate: **Approved** 2026-11-29 — the owner closed the round-4 Plannotator
  session (`dismissed`, 0 new annotations) and said "ok rồi, hãy tiếp tục" in
  chat; the 5 round-4 notes were resolved before that.
- Next phase: 08 — Developer handoff
