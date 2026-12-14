# Implementation Plan: field-display-label
Version: 2 | Status: DRAFT

## Technical solution overview

- **Data**: add `label text` (nullable) to `workspace_custom_field_definition` with a generated drizzle migration. No backfill, no unique index, no change to values (`project_custom_field_value` is keyed by `fieldId`). Task-level fields (`custom_field_definition`) are untouched.
- **API**: `label` optional in create/update bodies, normalized (trim, empty → `null`, max 80 → `400`), returned in `projectFieldDefinitionSchema`. Update keeps the stored label when the body omits it (`undefined`), clears on `null`/empty. The usage endpoint's dependent-formula items gain `label` so the delete dialog can show a display name. OpenAPI regenerated.
- **Web**: one helper `fieldDisplayName(field) = field.label?.trim() || field.name`. Settings dialog: "Display name" input (required on create, optional on edit) plus the existing key input, auto-filled from the display name until the user edits the key (pure `deriveFieldKey`, Vietnamese `đ`→`D`). Settings row shows the display name as the title and the key as secondary text. Every other human-facing reader of **workspace** fields uses the helper (projects table header/menu/filter/cell, project settings values, formula editor, delete/usage dialog). Task-level field views keep rendering `name` and are not touched.
- **CSV export**: header uses the display name; when two selected fields share a display name, their headers become `<label> (<name>)`. This lives in the API serializer, not the web.
- **Untouched**: `name` stays required and unique, values, formulas (references by `fieldId`), permissions, mobile/MCP (they keep reading `name`), and the `description`/`readOnly`/`ETag` contract.

## Phase list

| Phase | Name | Depends on | Result |
|---|---|---|---|
| P1 | Label column, API contract and settings UI | - | A workspace manager can set a display name (or let the key derive from it) and see it in settings. |
| P2 | Display name in projects table, project values and CSV | P1 | Every human-facing view of workspace fields and the CSV export show `label ?? name`; machine consumers still see `name`. |

---

## P1 - Label column, API contract and settings UI

### Objective

Add the `label` column and API surface, then make the workspace field settings page write and read it, including the auto-derived key in the create dialog. After this phase, `label` round-trips through the API and the settings page, and the usage endpoint carries it for the delete dialog.

### Scope

```
apps/api/drizzle/**
apps/api/src/database/schema.ts
apps/api/src/project-field/**
apps/docs/openapi.json
apps/web/src/components/settings/project-fields/**
apps/web/src/components/project-fields/types.ts
apps/web/src/lib/field-display-name.ts
apps/web/src/lib/field-display-name.test.ts
i18n/**
```

### Dependencies

Approved requirement spec v4 (G1 amendment attached to G3). No other phase.

### Tasks

- [ ] Generate the migration with `pnpm --filter @kaneo/api db:generate`, inspect the SQL (one `ALTER TABLE ... ADD COLUMN "label" text`), and confirm it is additive/nullable.
- [ ] Add `label: text("label")` to `workspaceCustomFieldDefinitionTable`; add `label: string | null` to `ProjectFieldDefinition`, `label?: string | null` to `ProjectFieldDefinitionInput` and `ProjectFieldUpdateInput`, and `label: string | null` to `NormalizedProjectFieldDefinition`.
- [ ] `normalizeLabel`: `trim`, empty → `null`, `> 80` chars → `400`; used in `normalizeProjectFieldDefinition`.
- [ ] `resolveProjectFieldUpdate`: add `label` to **both** return objects (the formula branch and the generic branch); `input.label === undefined` keeps `field.label`, otherwise normalize. Extend `CurrentProjectField` with `label`.
- [ ] Add `label` to `projectFieldDefinitionSchema` and to the usage `dependentProjectFormulaSchema`; include it in `findDependentProjectFields` select and the usage controller mapping.
- [ ] `pnpm openapi:check:fix`; confirm `apps/docs/openapi.json` documents `label` on the definition, both request bodies and the dependent-formula schema.
- [ ] Web: add `label: string | null` to `apps/web/src/components/project-fields/types.ts` and `label: null` to the `ProjectFieldDefinition` fixture in `project-field-form.test.ts`.
- [ ] Web form: add `label` to `ProjectFieldFormValues` and `projectFieldFormFromDefinition`; `validateProjectFieldForm` requires it only when `editingId` is absent (new error key `requiredLabel`), and still validates the key `name` (required, case-insensitive duplicate).
- [ ] Add `deriveFieldKey` in `settings/project-fields/field-key.ts` per BR-05 (`NFKD`, strip marks, `đ/Đ`→`d/D`, uppercase, `[^A-Z0-9]`→`_`, collapse/trim `_`, empty → `FIELD`, cap 50).
- [ ] Dialog: "Display name" input first, then the key input (monospace) with helper text; `keyTouched` state so the derived key fills only until the user edits it; editing an existing field never auto-fills; payload sends `label` (`trim() || null`) and `name`.
- [ ] Settings row: title `fieldDisplayName(field)`, key as secondary muted monospace text when `label` is set.
- [ ] Helper `field-display-name.ts` (one function) + its unit test.
- [ ] Delete/usage dialog: render dependent formulas with `label ?? name` using the new response field.
- [ ] i18n keys under `settings:workspaceProjectFields.*` for display name, key, key hint, required key errors; run `pnpm i18n:check:fix` (syncs every locale) then `pnpm i18n:check`.
- [ ] Tests per Test Requirements.

### Expected Files

- `apps/api/drizzle/00NN_*.sql` (generated)
- `apps/api/src/database/schema.ts`
- `apps/api/src/project-field/types.ts`
- `apps/api/src/project-field/schema.ts`
- `apps/api/src/project-field/response.ts`
- `apps/api/src/project-field/definition-rules.ts`
- `apps/api/src/project-field/definition-rules.test.ts`
- `apps/api/src/project-field/to-project-field-definition.ts`
- `apps/api/src/project-field/controllers/get-project-field-usage.ts`
- `apps/docs/openapi.json`
- `apps/web/src/components/project-fields/types.ts`
- `apps/web/src/components/settings/project-fields/project-field-form.ts`
- `apps/web/src/components/settings/project-fields/project-field-form.test.ts`
- `apps/web/src/components/settings/project-fields/project-field-dialog.tsx`
- `apps/web/src/components/settings/project-fields/field-key.ts`
- `apps/web/src/components/settings/project-fields/field-key.test.ts`
- `apps/web/src/components/settings/project-fields/project-field-row.tsx`
- `apps/web/src/components/settings/project-fields/project-field-delete-dialog.tsx`
- `apps/web/src/lib/field-display-name.ts`
- `apps/web/src/lib/field-display-name.test.ts`
- `i18n/*.json` (en-US source + `i18n:check:fix` sync)

### Acceptance Criteria

- AC-01, AC-02, AC-03, AC-04, AC-05, AC-07, AC-10.
- Editing a key-only field saves without a label; creating a field without a display name is blocked in the dialog.
- A PATCH omitting `label` leaves the stored value unchanged.

### Test Requirements

- API: label normalize (trim, empty, 81 chars), create stores label, update sets, clears on `null`, keeps on omission, formula field path keeps label, usage response includes label.
- Web: `deriveFieldKey` table (Vietnamese `Số hợp đồng` → `SO_HOP_DONG`, English, punctuation/emoji → `FIELD`, > 50 cap); form validation create-required/edit-optional; dialog auto-fill and "manual edit wins"; `fieldDisplayName` fallback.

### Risk Assessment

- Wrong update semantics could wipe labels (covered by the omission test).
- `đ` handling is easy to miss (covered by tests; the spec example depends on it).
- The usage schema change is additive; the delete dialog must not crash when `label` is null.

### Rollback / Migration

The migration only adds a nullable column. Rollback is dropping the column; existing rows, values and revisions are untouched. No backfill runs.

---

## P2 - Display name in projects table, project values and CSV

### Objective

Show the display name everywhere a person reads a **workspace** field outside the settings page, and in the CSV export, while JSON/API/MCP consumers keep reading `name`. Task-level custom fields are not part of this phase.

### Scope

```
apps/web/src/components/project-table/**
apps/web/src/components/settings/project-general/**
apps/web/src/components/settings/project-fields/project-field-formula-editor.tsx
apps/api/src/project-field/csv.ts
apps/api/src/project-field/csv.test.ts
apps/api/src/project-field/controllers/export-project-field-table.test.ts
```

### Dependencies

P1 (label in response and helper).

### Tasks

- [ ] Projects table: column header, column menu, filter dialog (`aria-label`/`SelectValue`), sort control, field cell `aria-label`/`name` → helper; column identity and widths remain keyed by `field.id`; add `label: null` to the fixture in `project-fields-table.test.tsx`.
- [ ] Project settings field values (`project-field-value-row.tsx`) → helper for title, `aria-label` and input `name`/`title`.
- [ ] Formula editor: field options/labels → helper; formula values still reference `fieldId`.
- [ ] CSV: `serializeProjectFieldCsvHeader` uses the display name; if two selected fields share a label, header is `<label> (<name>)`; label-less fields keep `name`; keep `guardCell`/`csvCell`.
- [ ] Tests per Test Requirements.

### Expected Files

- `apps/web/src/components/project-table/project-fields-table.tsx`
- `apps/web/src/components/project-table/project-fields-table-row.tsx`
- `apps/web/src/components/project-table/project-table-column-menu.tsx`
- `apps/web/src/components/project-table/project-table-filter-dialog.tsx`
- `apps/web/src/components/project-table/project-table-sort-control.tsx`
- `apps/web/src/components/project-table/project-field-cell.tsx`
- `apps/web/src/components/project-table/project-fields-table.test.tsx`
- `apps/web/src/components/settings/project-general/project-field-value-row.tsx`
- `apps/web/src/components/settings/project-fields/project-field-formula-editor.tsx`
- `apps/api/src/project-field/csv.ts`
- `apps/api/src/project-field/csv.test.ts`
- `apps/api/src/project-field/controllers/export-project-field-table.test.ts`

### Acceptance Criteria

- AC-06, AC-09, AC-11.
- A `label = null` field renders its key everywhere, exactly as today.
- Machine consumers are unchanged: `GET /api/project-field/workspace/{ws}`, MCP output and table filters still use `name` for identity.

### Test Requirements

- Existing render tests that assert field text keep passing; add/adjust the smallest assertion for the projects table header and cell aria.
- CSV: unique labels → label headers; duplicate labels → `label (name)`; no label → name; header escaping still guarded.
- No change to filter/sort query identity, and no change to task-level field views.

### Risk Assessment

- Missing a render site leaves a raw key visible next to labelled fields.
- CSV header changes may break a downstream script that matches names; documented in the spec and gated by G1 (the owner accepted the display rule).
- The projects table is the highest-risk read site because its columns are persisted by `field.id`; label is display-only.

### Rollback / Migration

No migration. Reverting the phase restores `name` rendering; data is unchanged.

---

## Change history

| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-14 | Initial plan from requirement spec v3 | — |
| 2 | 2026-12-14 | Ponytail review: task-level field views removed (they read `custom_field_definition`, not workspace fields), web type + fixtures added, i18n scope widened to `i18n/**` with `i18n:check:fix`, controllers dropped from Expected Files, P2 scope narrowed | Spec surfaces, P1/P2 tasks and scopes |
