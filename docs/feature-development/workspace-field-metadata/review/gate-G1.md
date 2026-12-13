# Gate G1: Requirements approved
Feature: workspace-field-metadata | Prepared on 2026-12-13 | Version: 2

**Review:** `docs/feature-development/workspace-field-metadata/requirement-spec.md` (context: `project-context.md`)

**Summary:** Spec covers R1 (nullable workspace-field `description`, API + OpenAPI + settings textarea/helper) and R2 (list endpoint returns per-field `description`/`readOnly` and an `ETag` revision; `304` empty body on match). Three contract decisions are embedded per your answers: array body kept with `ETag` transport, description trimmed/empty→null/max 500, empty-workspace revision `"0-0"`. Changes since v1: R3 removed from this spec entirely (out of scope for the repo); revision behaviour for fields created one by one is now explicit — every create changes the count and therefore the revision, with no batching or debounce, so a client that cached before setup refetches once after it (BR-13). Frozen principles (no project schema change, no create-API change, no task-level mirroring, no seed) stay as business rules and out of scope.

**Open points:** none. Accepted known limit: revision can repeat if the newest field is updated within the same millisecond as the current max timestamp (BR-06, §7).

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to the next stage. Refuse = tell the agent what to change.)
