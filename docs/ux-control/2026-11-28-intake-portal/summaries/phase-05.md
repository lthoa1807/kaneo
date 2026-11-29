# Phase 05 — Persona Experience

- Phase: 05 — Persona Experience
- Status: Completed (6 scenarios partial/blocked)
- Scope: P01–P04, 28 scenarios; local test instance
- Input artifacts: `00-context/persona-definitions.md`,
  `01-scenarios/test-scenarios.md`, `references/agent-browser-guidelines.md`
- Output artifacts:
  - `02-experience/guest-report.md`
  - `02-experience/manager-report.md`
  - `02-experience/viewer-report.md`
  - `02-experience/admin-report.md`
  - `02-experience/guest-edge-report.md`
  - `02-experience/evidence/**` (55 screenshots)
- Completed: SC-G02–G07, G09–G12; SC-M01–M09; SC-V01–V02; SC-A01–A04;
  SC-G01/G08/G10/G12 closed by the edge run.
- Key findings (pre-adjudication):
  - Blocked: SC-V03 (no staff role without intake read); SC-G01/G08 were blocked in run 1 and re-run after seeding.
  - Mobile create sheet cannot submit (F-007); detail not keyboard-scrollable (F-019).
  - Viewer role sees no intake at all (F-001).
  - Guest actions leave detail/list stale (F-008).
  - Staff detail has no requester (F-002); guest feedback labelled "Team" (F-003).
- Evidence: `02-experience/evidence/` (paths in each report)
- Unresolved questions: screen reader, 200% zoom, real touch device not tested;
  server rejection of guest "all projects" unverified.
- Skipped/Deviations:
  - SC-V03 blocked (no role without intake read; role edits not allowed).
  - Fake email used for the pending invitation; A02 verified with an existing guest.
  - No request-less guest existed at first; seeded `uxr.empty` and re-ran.
- Gate: None (Phase 06 gate follows)
- Next phase: 06 — Assessment; read experience reports, personas, business constraints
