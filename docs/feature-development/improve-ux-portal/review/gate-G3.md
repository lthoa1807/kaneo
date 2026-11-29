# Gate G3: Implementation plan approval
Feature: improve-ux-portal | Prepared on 2026-11-29 | Version: 1

**Review:** `implementation-plan.md` (7 phases, registered in `wf` with file scopes)

**Summary:** Seven vertical slices in the approved spec's order: P1 copy/states/stepper no-schema; P2 mobile + keyboard; P3 staff context + lifecycle actions; P4 project heading, `group=finished` + count, six-column staff queue; P5 `assignee_id` migration + endpoint + select (the only schema change); P6 read-only staff scope (`read` project-wide) with an integration test; P7 route guard + shell landmarks/contrast. Each phase lists objective, files, acceptance criteria, tests and risk; P5 carries its migration and rollback.

**Decisions to be aware of:**
1. A **reader** (holds `read`, not a guest) gets the staff detail — requester, activity, linked tasks — with no action row. This widens what a viewer can read compared with today (nothing), but matches persona P03 and FR-02. Guest payloads stay ownership-scoped and never include `assignee`.
2. P5 is registered as depending on P3 only; the assignee column builds on P4's list, so in practice P4 lands first.
3. P7 is independent and can be done at any point.

**Open points:** none.

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = the plan is fixed; each phase still needs its own authorisation before it runs. Refuse = tell the agent what to change.)
