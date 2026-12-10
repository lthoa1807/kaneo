# Gate G3: Implementation plan approval
Feature: include-archived-projects | Prepared on 2026-12-09 | Version: 1

**Review:** implementation-plan.md (+ project-context.md for background)

**Summary:** Single-phase plan (profile `light`). Wire the already-existing `includeArchived` search param and `useGetProjects` option into the Projects **Overview** view: a Checkbox toggle in the shared header actions, the existing **Archived** badge on archived rows, and drag-reorder disabled while archived rows are shown (the reorder mutation assumes the active list). No backend, DB, or i18n changes — both i18n strings already exist in every locale, so the `i18n:check` parity gate is untouched.

**Open points:** none

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to the next stage. Refuse = tell the agent what to change.)
