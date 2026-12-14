# Gate G1: Requirements approved
Feature: field-display-label | Prepared on 2026-12-14 | Version: 2

**Review:** `docs/feature-development/field-display-label/requirement-spec.md` (v3)

**Summary:** Adds a nullable `label` (human display name) to workspace custom field definitions, end to end (migration → API → OpenAPI → web). `name` stays the machine key: unique per workspace, required by the API, read by agents, formulas and JSON clients. Web views, filters, formula displays and the CSV export render `label ?? name`; existing key-only fields are unchanged until someone sets a label. The web create dialog requires a display name and auto-derives an editable key (`Số hợp đồng` → `SO_HOP_DONG`, including `đ`); editing an old field does not require a label. Values are keyed by `fieldId`, so label/key renames never touch stored data. Mobile and MCP keep reading `name` in this change.

**Since v1:** applied the ponytail review: `đ`→`d` mapping (the v1 example was wrong), label required only on create, PATCH without `label` keeps it, CSV headers disambiguate duplicate labels as `label (name)`, CSV work assigned to the API serializer, usage endpoint carries `label` for the delete dialog, and the case-variant key limitation documented instead of changing the index.

**Open points:** none. Choices for this gate: CSV header uses the display name (with `label (name)` on duplicates); usage dependent-formula schema gains `label`; display name required only when creating in the web dialog.

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to planning. Refuse = tell the agent what to change.)
