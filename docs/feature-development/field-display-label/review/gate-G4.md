# Gate G4: Final acceptance

Feature: field-display-label | Prepared on 2026-12-14 | Version: 4

**Review:** `review/final-acceptance-report.md` (plus `execution/p01.md`, `execution/p02.md`, `review/p02-review.md`)

**Summary:** P1 and P2 are both approved and committed (`4f412fe51`, `a710da302`), and Fork CI run 49222244096 is green on lint, i18n, openapi, typecheck, build and the four Postgres integration shards. The feature adds a display `label` to workspace custom fields: `name` stays the machine key, the UI renders `label ?? name`, the settings dialog derives the key from the display name on create only, and the CSV header uses the label with `label (name)` for duplicates.

**Open points:** none blocking. Known limits stay as specified: the label is not unique, mobile/MCP and task-level fields are out of scope, and no end-to-end browser run was automated.

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = the feature is complete and ready for you to merge PR #42. Refuse = tell the agent what to change.)
