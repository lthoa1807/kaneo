# Gate G3: Implementation plan approved
Feature: workspace-field-metadata | Prepared on 2026-12-13 | Version: 4

**Review:** `docs/feature-development/workspace-field-metadata/implementation-plan.md` (spec v4: revision includes the workspace id, query wins over `If-None-Match`)

**Summary:** Two vertical phases. **P1** ships description end to end: nullable column + generated migration, workspace-only normalization in `definition-rules.ts` (shared task-level helper untouched), description preserved when a PATCH omits it, request/response schemas with the 500-char limit documented in OpenAPI, settings textarea/helper, web fixture updates, unit + integration tests, OpenAPI regen. **P2** ships the agent metadata: computed `readOnly` (formula only) and a workspace-scoped `revision` (`<workspaceId>:<maxUpdatedAtMs>-<count>`, `<workspaceId>:0-0` when empty) returned in `ETag`, with `304` empty-body + same ETag on an exact match; `?revision=` wins when both validators are present. Body stays a bare array (BR-12).

Confirmed with you: `description` stays optional everywhere (no UI-only or database requirement) — existing clients keep working and undeclared fields stay `null` instead of fake placeholders.

Changes since v2: round-2 review fixes (OpenAPI limit note, precedence rule, stale spec note). Round 3 named every remaining fixture (7 web + 2 API definition, 2 P2 `readOnly`) so both scoped typechecks can pass. Phases are registered in `wf` (P1, P2 → depends on P1).

**Open points:** none. Known limit: a same-workspace revision can repeat if the newest field is updated within the same millisecond as the current max (BR-06).

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to the next stage. Refuse = tell the agent what to change.)


