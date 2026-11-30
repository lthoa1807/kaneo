# Gate G1: Requirements approval
Feature: improve-ux-portal | Prepared on 2026-11-29 | Version: 2

**Review:** `requirement-spec.md` (13 FRs, 47 ACs, 13 business rules)

**Summary:** Applies the approved UX handoff (`docs/ux-control/2026-11-28-intake-portal/05-handoff/ux-improvement-specification.md`, UX-01 … UX-13) as a delta on the shipped portal — the portal itself is already on `main`. FR-01 … FR-13 map one-to-one to UX-01 … UX-13, so nothing new is invented here; the spec adds actors, business rules, edge cases, and a verifiable AC row per criterion. The only schema change is a nullable `intake_request.assignee_id` plus `PATCH /requests/{requestId}/assignee` (FR-13); the only other backend changes are `group=finished` + count (FR-10) and widening `read` to project-wide (FR-02, your decision today). Server-side search for 100+ rows is explicitly out of scope.

**Changes in v2 (from your review note):** the actor table now states that Kaneo has no project-level owner — `project` has no owner column and roles are the better-auth workspace roles `owner`/`admin`/`member`/`viewer`/`guest`. "Owner" in FR-13 / BR-11 therefore means the workspace `owner`/`admin` role, and "member" means a `manage` holder that is neither.

**Open points:** none — UX-02 was resolved (widen `read` to project-wide) before this gate; the project-owner question is answered above.

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to the next stage. Refuse = tell the agent what to change.)
