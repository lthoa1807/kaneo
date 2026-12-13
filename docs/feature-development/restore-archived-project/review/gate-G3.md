# Gate G3: Implementation plan approval
Feature: restore-archived-project | Prepared on 2026-12-13 | Version: 1

**Review:** docs/feature-development/restore-archived-project/implementation-plan.md

**Summary:** Single-phase plan: a ⋯ menu on archived rows in both project list views, with one item "Restore project" that opens the existing confirmation dialog and calls the existing `useUnarchiveProject` mutation. No API, DB, i18n key or locale change. The action is wrapped so its clicks do not reach the Overview row's board navigation.

**Open points:** none

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to the next stage. Refuse = tell the agent what to change.)
