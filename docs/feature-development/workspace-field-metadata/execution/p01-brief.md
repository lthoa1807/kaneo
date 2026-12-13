# P1 Brief — Description end to end

## Objective
Workspace project fields carry an optional `description` that admins can set in the settings dialog and agents receive in list/create/update responses, without touching task-level custom fields.

## Scope
`apps/api/src/database/**,apps/api/src/project-field/**,apps/api/drizzle/**,apps/web/src/components/project-fields/**,apps/web/src/components/settings/project-fields/**,i18n/**,tests/api-integration/project-field-definitions.test.ts,apps/docs/openapi.json,docs/feature-development/workspace-field-metadata/**`

## Dependencies
Approved requirement spec (G1), approved plan (G3). No dependency on P2.

## Tasks
- [ ] Add `description: text("description")` (nullable) to `workspaceCustomFieldDefinitionTable`; run `pnpm --filter @kaneo/api db:generate` and inspect the SQL (single `ALTER TABLE ... ADD COLUMN`, no backfill, no NOT NULL).
- [ ] Extend API types: `ProjectFieldDefinition.description: string | null`, `NormalizedProjectFieldDefinition.description: string | null`, `ProjectFieldDefinitionInput.description?: string | null`, `ProjectFieldUpdateInput.description?: string | null`, and add `description: string | null` to `CurrentProjectField` in `definition-rules.ts`.
- [ ] Add `normalizeDescription` (trim, `""` → `null`, `>500` → `badRequest`) in `definition-rules.ts`; apply it in `normalizeProjectFieldDefinition`, and in both the formula branch and the general branch of `resolveProjectFieldUpdate` as `input.description === undefined ? field.description : normalizeDescription(input.description)` (description is not passed to the shared `resolveFieldUpdate`).
- [ ] Add `description` to `createProjectFieldBody`, `updateProjectFieldBody` and `projectFieldDefinitionSchema`; confirm `toProjectFieldDefinition` passes it through. Document the limit in the Zod schema with `.openapi({ description: "Trimmed before saving; at most 500 characters after trimming." })`.
- [ ] Add unit tests in `apps/api/src/project-field/definition-rules.test.ts`: trim, whitespace-only → null, empty → null, exactly 500 accepted, 501 rejected, `undefined` keeps the current value on update (rename keeps the description).
- [ ] Extend `tests/api-integration/project-field-definitions.test.ts`: create with `"  hello  "` returns `"hello"`; update sets and clears (`null`/`""`) description; default response is `null`; 501 chars → `400`; description allowed on a formula field.
- [ ] Web: add `description` to `apps/web/src/components/project-fields/types.ts`, `ProjectFieldFormValues`/`emptyProjectFieldForm`/`projectFieldFormFromDefinition`, extend `project-field-form.test.ts` for the roundtrip, and update every fixture that builds a `ProjectFieldDefinition` or `ProjectFieldWithValue`: `project-field-form.test.ts`, `apps/web/src/components/project-table/project-fields-table.test.tsx`, `project-table-search.test.ts`, `project-table-preferences.test.ts`, `apps/web/src/components/settings/project-general/project-field-value-row.test.tsx`, `project-field-values-section.test.tsx`, `apps/web/src/hooks/mutations/project-field/use-set-project-field-value.test.tsx`; plus the API fixtures `apps/api/src/project-field/csv.test.ts` and `apps/api/src/project-field/controllers/export-project-field-table.test.ts`.
- [ ] Web UI: Description textarea in `project-field-dialog.tsx` (label, helper text, `maxLength=500`), submit it through the existing create/update hooks; in `project-field-row.tsx` show the description as a muted line, or the localized empty state when it is null.
- [ ] i18n: add `descriptionLabel`, `descriptionPlaceholder`, `descriptionHint`, `descriptionEmpty` under `settings:workspaceProjectFields`; run `pnpm i18n:check:fix` and inspect the propagated locale values.
- [ ] Regenerate OpenAPI with `pnpm openapi:check:fix`.
- [ ] Run scoped checks and record them in `execution/p01.md`.

## Expected Files
- `apps/api/src/database/schema.ts`
- `apps/api/drizzle/<generated>.sql`, `apps/api/drizzle/meta/*`
- `apps/api/src/project-field/types.ts`
- `apps/api/src/project-field/definition-rules.ts`
- `apps/api/src/project-field/schema.ts`
- `apps/api/src/project-field/response.ts`
- `apps/api/src/project-field/definition-rules.test.ts` (new)
- `apps/api/src/project-field/csv.test.ts`
- `apps/api/src/project-field/controllers/export-project-field-table.test.ts`
- `apps/web/src/components/project-fields/types.ts`
- `apps/web/src/components/settings/project-fields/project-field-form.ts`
- `apps/web/src/components/settings/project-fields/project-field-form.test.ts`
- `apps/web/src/components/settings/project-fields/project-field-dialog.tsx`
- `apps/web/src/components/settings/project-fields/project-field-row.tsx`
- `apps/web/src/components/project-table/project-fields-table.test.tsx`
- `apps/web/src/components/project-table/project-table-search.test.ts`
- `apps/web/src/components/project-table/project-table-preferences.test.ts`
- `apps/web/src/components/settings/project-general/project-field-value-row.test.tsx`
- `apps/web/src/components/settings/project-general/project-field-values-section.test.tsx`
- `apps/web/src/hooks/mutations/project-field/use-set-project-field-value.test.tsx`
- `i18n/*.json`
- `tests/api-integration/project-field-definitions.test.ts`
- `apps/docs/openapi.json`
- `docs/feature-development/workspace-field-metadata/**`

## Acceptance Criteria
AC-01, AC-02, AC-03, AC-04 (description part), AC-07 (description part), AC-08, AC-10, AC-11.

## Test Requirements
- Unit: `pnpm --filter @kaneo/api exec vp test run --config vitest.config.ts src/project-field/definition-rules.test.ts`
- Unit: `pnpm --filter @kaneo/web exec vp test run --config vitest.config.ts src/components/settings/project-fields/project-field-form.test.ts`
- Scoped typecheck: `pnpm --filter @kaneo/api typecheck`, `pnpm --filter @kaneo/web typecheck`
- Integration (needs `kaneo-dev-pg`): one file, `tests/api-integration/project-field-definitions.test.ts`.
- `pnpm openapi:check`, `pnpm i18n:check`, scoped lint on the touched files.

## Constraints
- Do not touch task-level custom fields or `apps/api/src/custom-field/resolve-field-update.ts`.
- No backfill, no NOT NULL.
- Write no code outside the scope list; `description` never appears on project/task UI.
