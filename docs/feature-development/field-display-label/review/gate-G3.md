# Gate G3: Implementation plan approved
Feature: field-display-label | Prepared on 2026-12-14 | Version: 2

**Review:** `docs/feature-development/field-display-label/implementation-plan.md` (v2) and the G1 amendment in `requirement-spec.md` (v4).

**Summary:** Two vertical phases. P1 adds the nullable `label` column with a generated additive migration, the API create/update/response/usage contract (omitted `label` keeps the stored value; >80 chars → 400), the OpenAPI regeneration, and the workspace settings UI: display-name input, auto-derived editable key (`Số hợp đồng` → `SO_HOP_DONG`), row title + secondary key, delete-dialog labels. P2 applies `label ?? name` to the workspace-field readers outside settings (projects table header/menu/filter/cell, project settings values, formula editor) and to the CSV export header (duplicate labels become `label (name)`), leaving `name` as the machine identity everywhere. No backfill, no unique index change, no value/formula/permission changes; mobile and MCP stay on `name`.

**G1 amendment (needs your approval here):** spec v3 listed the task properties rail/chips and task filters as display sites. Those read the separate project-scoped `custom_field_definition`, not the workspace definitions this feature changes, so they can never show `label`. Spec v4 removes them, adds AC-11 (task views unchanged) and records task-level fields as out of scope — the scope you confirmed in chat ("Chỉ workspace fields").

**Since v1:** ponytail review applied: task-level surfaces removed from spec and P2; the web `ProjectFieldDefinition` type and the two test fixtures added to P1; i18n scope widened from `en-US` to `i18n/**` with `i18n:check:fix` (the check compares all locales); API controllers dropped from Expected Files; P2 scope narrowed to the files that actually render workspace fields.

**Scope registration to fix before P1 starts** (wf has no command to edit a registered scope and I must not edit `state.json` myself): in `docs/feature-development/field-display-label/state.json`, P1 `scope` — replace `"i18n/en-US.json"` with `"i18n/**"` and add `"apps/web/src/components/project-fields/types.ts"`. P2 needs no change.

**Open points:** none. Approving G3 does not start any phase; P1 starts only after a separate "start P1" decision.

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = the amended spec and the plan are locked. Refuse = tell the agent what to change.)
