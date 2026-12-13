# Implementation Plan: workspace-field-metadata
Version: 4 | Status: DRAFT

## Technical solution overview

**Description (R1)** goes on `workspace_custom_field_definition` as a nullable `text` column. Normalization is workspace-specific: a small `normalizeDescription` helper in `apps/api/src/project-field/definition-rules.ts` (trim, empty → null, >500 → `400`) is applied in `normalizeProjectFieldDefinition` and in both branches of `resolveProjectFieldUpdate`. On update, `description` is added to `CurrentProjectField` and resolved as `input.description === undefined ? field.description : normalizeDescription(input.description)`, so a PATCH that does not send a description (a rename) keeps the stored one. The shared `apps/api/src/custom-field/resolve-field-update.ts` is **not** touched (it also serves task-level custom fields, which must not get a description — D1). `toProjectFieldDefinition` spreads the stored row, so the new column passes through; the Zod request/response schemas add `description: z.string().nullable()` with an `.openapi({ description: "Trimmed before saving; at most 500 characters after trimming." })` note so the limit is visible in `apps/docs/openapi.json` without a `maxLength` that would reject trailing whitespace.

**Metadata (R2)** is computed, not stored:
- `readOnly` is derived in `toProjectFieldDefinition` (`field.type === "formula"`) and added to `projectFieldDefinitionSchema`.
- `revision` is a pure helper `projectFieldRevision(workspaceId, fields)` in a new `apps/api/src/project-field/revision.ts`: `<workspaceId>:<max(updatedAt).getTime()>-<fields.length>`, or `<workspaceId>:0-0` for an empty workspace. The workspace id is part of the value so two workspaces can never produce the same ETag (spec v3). It is computed from the same rows the list controller already returns (no extra query).
- The list route gets an optional `revision` query param, returns the revision in `ETag: "<revision>"`, and answers `304` with an empty body (and the same `ETag`) when the supplied value (query or `If-None-Match`, weak prefix/quotes normalized) matches. The body stays the current bare array.

**UI (R1 only)** extends the existing settings dialog with a Description textarea (max length 500, helper text) and shows the description in each field row as muted text; it does not consume `revision` (TanStack Query + WebSocket invalidation already keep the page fresh). User-facing copy is added under `settings:workspaceProjectFields.*` in `i18n/en-US.json`, then propagated with `pnpm i18n:check:fix` so the locale key sets stay equal.

**OpenAPI** is regenerated with `pnpm openapi:check:fix` at the end of each phase. The `@hono/zod-openapi` route for the list gets a documented `ETag` response header and a `304` response; if the library does not accept a Zod schema in `headers`, the documented OpenAPI header object form is used.

**Checks**: focused unit tests and scoped `@kaneo/api` / `@kaneo/web` typecheck run locally; the PostgreSQL integration file runs locally only when `kaneo-dev-pg` is available, otherwise the Fork CI integration shards cover it (branch push / draft PR owned by the user).

## Phase list
| Phase | Name | Depends on | Result |
|---|---|---|---|
| P1 | Description end to end | - | Nullable column + create/update/list support + settings textarea/helper + tests |
| P2 | Agent metadata: readOnly + revision | P1 | `readOnly` and `ETag` revision on the list route, `304` on match, docs + tests |

---

## P1 - Description end to end

### Objective
Workspace project fields carry an optional `description` that admins can set in the settings dialog and agents receive in the list/create/update responses, without touching task-level custom fields.

### Scope
`apps/api/src/database/**,apps/api/src/project-field/**,apps/api/drizzle/**,apps/web/src/components/project-fields/**,apps/web/src/components/settings/project-fields/**,i18n/**,tests/api-integration/project-field-definitions.test.ts,apps/docs/openapi.json,docs/feature-development/workspace-field-metadata/**`

### Dependencies
Approved requirement spec (G1). No dependency on P2.

### Tasks
- [ ] Add `description: text("description")` (nullable) to `workspaceCustomFieldDefinitionTable`; run `pnpm --filter @kaneo/api db:generate` and inspect the SQL (single `ALTER TABLE ... ADD COLUMN`, no backfill, no NOT NULL).
- [ ] Extend API types: `ProjectFieldDefinition.description: string | null`, `NormalizedProjectFieldDefinition.description: string | null`, `ProjectFieldDefinitionInput.description?: string | null`, `ProjectFieldUpdateInput.description?: string | null`, and add `description: string | null` to `CurrentProjectField` in `definition-rules.ts`.
- [ ] Add `normalizeDescription` (trim, `""` → `null`, `>500` → `badRequest`) in `definition-rules.ts`; apply it in `normalizeProjectFieldDefinition`, and in both the formula branch and the general branch of `resolveProjectFieldUpdate` as `input.description === undefined ? field.description : normalizeDescription(input.description)` (description is not passed to the shared `resolveFieldUpdate`).
- [ ] Add `description` to `createProjectFieldBody`, `updateProjectFieldBody` and `projectFieldDefinitionSchema`; confirm `toProjectFieldDefinition` passes it through.
- [ ] Add unit tests in `apps/api/src/project-field/definition-rules.test.ts`: trim, whitespace-only → null, empty → null, exactly 500 accepted, 501 rejected, `undefined` keeps the current value on update (rename keeps the description).
- [ ] Extend `tests/api-integration/project-field-definitions.test.ts`: create with `"  hello  "` returns `"hello"`; update sets and clears (`null`/`""`) description; default response is `null`; 501 chars → `400`; description allowed on a formula field.
- [ ] Web: add `description` to `apps/web/src/components/project-fields/types.ts`, `ProjectFieldFormValues`/`emptyProjectFieldForm`/`projectFieldFormFromDefinition`, extend `project-field-form.test.ts` for the roundtrip, and update every fixture that builds a `ProjectFieldDefinition` or `ProjectFieldWithValue`: `project-field-form.test.ts`, `apps/web/src/components/project-table/project-fields-table.test.tsx`, `project-table-search.test.ts`, `project-table-preferences.test.ts`, `apps/web/src/components/settings/project-general/project-field-value-row.test.tsx`, `project-field-values-section.test.tsx`, `apps/web/src/hooks/mutations/project-field/use-set-project-field-value.test.tsx`; plus the API fixtures `apps/api/src/project-field/csv.test.ts` and `apps/api/src/project-field/controllers/export-project-field-table.test.ts`, so both scoped typechecks stay green.
- [ ] Web UI: Description textarea in `project-field-dialog.tsx` (label, helper text, `maxLength=500`), submit it through the existing create/update hooks; in `project-field-row.tsx` show the description as a muted line, or the localized empty state when it is null.
- [ ] i18n: add `descriptionLabel`, `descriptionPlaceholder`, `descriptionHint`, `descriptionEmpty` under `settings:workspaceProjectFields` (no `descriptionTooLong`: the textarea limit makes it unreachable); run `pnpm i18n:check:fix` and inspect the propagated locale values.
- [ ] Regenerate OpenAPI with `pnpm openapi:check:fix` and commit the diff.
- [ ] Run scoped checks (see Test Requirements) and record the results in `execution/p01.md`.

### Expected Files
- `apps/api/src/database/schema.ts`
- `apps/api/drizzle/<generated>.sql`, `apps/api/drizzle/meta/*` (generated)
- `apps/api/src/project-field/types.ts`
- `apps/api/src/project-field/definition-rules.ts`
- `apps/api/src/project-field/schema.ts`
- `apps/api/src/project-field/response.ts`
- `apps/api/src/project-field/definition-rules.test.ts` (new)
- `apps/web/src/components/project-fields/types.ts`
- `apps/web/src/components/settings/project-fields/project-field-form.ts`
- `apps/web/src/components/settings/project-fields/project-field-form.test.ts`
- `apps/web/src/components/project-table/project-fields-table.test.tsx`
- `apps/web/src/components/project-table/project-table-search.test.ts`
- `apps/web/src/components/project-table/project-table-preferences.test.ts`
- `apps/web/src/components/settings/project-general/project-field-value-row.test.tsx`
- `apps/web/src/components/settings/project-general/project-field-values-section.test.tsx`
- `apps/web/src/hooks/mutations/project-field/use-set-project-field-value.test.tsx`
- `apps/api/src/project-field/csv.test.ts`
- `apps/api/src/project-field/controllers/export-project-field-table.test.ts`
- `apps/web/src/components/settings/project-fields/project-field-dialog.tsx`
- `apps/web/src/components/settings/project-fields/project-field-row.tsx`
- `i18n/*.json`
- `tests/api-integration/project-field-definitions.test.ts`
- `apps/docs/openapi.json`
- `docs/feature-development/workspace-field-metadata/**`

### Acceptance Criteria
AC-01, AC-02, AC-03, AC-04 (description part), AC-07 (description part), AC-08, AC-10, AC-11.

### Test Requirements
- Unit: `pnpm --filter @kaneo/api exec vp test run --config vitest.config.ts src/project-field/definition-rules.test.ts`
- Unit: `pnpm --filter @kaneo/web exec vp test run --config vitest.config.ts src/components/settings/project-fields/project-field-form.test.ts`
- Scoped typecheck: `pnpm --filter @kaneo/api typecheck`, `pnpm --filter @kaneo/web typecheck`
- Integration (needs `kaneo-dev-pg`): one file, `tests/api-integration/project-field-definitions.test.ts`; otherwise left to Fork CI.
- `pnpm openapi:check`, `pnpm i18n:check`, scoped lint on the touched files.

### Risk Assessment
- Migration on existing installations: additive nullable column only; low risk.
- Missing a code path that builds a definition object (reorder response, project-field-with-value) → those reuse `toProjectFieldDefinition` or the schema, so `description` must be nullable everywhere; typecheck + response test cover it.
- Form state regression for the dialog; covered by the form unit test.
- i18n check fails until all locales are updated; fixed by `i18n:check:fix`.

### Rollback / Migration
Migration is additive and nullable. Rollback (before release) = `ALTER TABLE "workspace_custom_field_definition" DROP COLUMN "description"` plus reverting the schema/generated migration. Dropping the column loses only entered descriptions; no project values or field definitions are affected.

---

## P2 - Agent metadata: readOnly + revision

### Objective
The list endpoint tells an agent, in one call, which fields are editable metadata-wise (`readOnly`) and gives a stateless `revision` so an unchanged workspace can answer `304` with an empty body.

### Scope
`apps/api/src/project-field/**,apps/web/src/components/project-fields/types.ts,tests/api-integration/project-field-definitions.test.ts,apps/docs/openapi.json,docs/feature-development/workspace-field-metadata/**`

### Dependencies
P1 (description present in the response).

### Tasks
- [ ] Add `readOnly: z.boolean()` to `projectFieldDefinitionSchema` and `readOnly: field.type === "formula"` in `toProjectFieldDefinition`. Because the mapper returns `ProjectFieldDefinition`, add `readOnly: boolean` to that API type and set `readOnly: false` in the two API fixtures (`apps/api/src/project-field/csv.test.ts`, `apps/api/src/project-field/controllers/export-project-field-table.test.ts`). No web type change: the web UI does not read `readOnly`, and adding a required field would churn seven web fixtures for no use.
- [ ] Add `apps/api/src/project-field/revision.ts` with `projectFieldRevision(workspaceId, fields)` (`<workspaceId>:0-0` when empty) and `matchesProjectFieldRevision(value, revision)` (strip weak prefix and quotes, exact match only, no `*`), plus unit tests.
- [ ] Add optional `revision` query param to the list route; compute the revision in the route handler from the controller result and return `ETag: "<revision>"` on `200`. When both `?revision=` and `If-None-Match` are present, the query value wins; the header is only used when the query is absent.
- [ ] Short-circuit a match (query `revision` or `If-None-Match`) to `c.body(null, 304, { ETag })`; document the `304` response and the `ETag` header in the OpenAPI route.
- [ ] Extend `tests/api-integration/project-field-definitions.test.ts`: `ETag` format includes the workspace id and `<workspaceId>:0-0` on an empty workspace; create/update/delete change the revision; repeated GET with query and with `If-None-Match` returns `304` with an empty body **and the same `ETag`** (and a request with both uses the query value); mismatch/malformed returns `200`; `readOnly` is true only for formula fields.
- [ ] Regenerate OpenAPI with `pnpm openapi:check:fix`.
- [ ] Run scoped checks and record them in `execution/p02.md`.

### Expected Files
- `apps/api/src/project-field/revision.ts` (new)
- `apps/api/src/project-field/revision.test.ts` (new)
- `apps/api/src/project-field/types.ts`
- `apps/api/src/project-field/response.ts`
- `apps/api/src/project-field/to-project-field-definition.ts`
- `apps/api/src/project-field/index.ts`
- `apps/api/src/project-field/csv.test.ts`
- `apps/api/src/project-field/controllers/export-project-field-table.test.ts`
- `tests/api-integration/project-field-definitions.test.ts`
- `apps/docs/openapi.json`
- `docs/feature-development/workspace-field-metadata/**`

### Acceptance Criteria
AC-04 (readOnly part), AC-05, AC-06, AC-07 (ETag/304 part), AC-09.

### Test Requirements
- Unit: revision format/matching tests (new file).
- Integration: the extended definitions test file (local PG when available, otherwise CI).
- Scoped typechecks for `@kaneo/api` and `@kaneo/web` (typed client sees the new header/304); `pnpm openapi:check`; scoped lint.

### Risk Assessment
- `@hono/zod-openapi` header/304 response shape: if `headers` with a Zod schema is rejected, use the OpenAPI object form; the 304 body must stay empty.
- The typed client (`packages/libs`) must not break on the added `304`; typecheck catches it. If inference widens awkwardly, tag the call site with `InferResponseType<..., 200>` rather than changing callers.
- Revision collision inside one millisecond (BR-06 known limit): tests must not assert that two updates always differ within the same millisecond.

### Rollback / Migration
No database change. Rollback = revert the route/response edits and regenerate OpenAPI; old clients keep the array body.

---

## Change history
| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-13 | Plan for the approved R1/R2 spec | First draft for G3 |
| 2 | 2026-12-13 | Review findings: description preserved on update (`CurrentProjectField`), web fixtures listed, revision scoped with workspace id (spec v3), no web `readOnly`/dead i18n key, 304 test asserts the ETag header | P1/P2 task lists expanded; ETag value changes |
| 3 | 2026-12-13 | Review round 2: OpenAPI documents the 500-char limit, query wins over `If-None-Match`, formula description stays optional (spec v4) | Tasks clarified; no code change |
| 4 | 2026-12-13 | Review round 3: all 7 remaining fixtures named (3 web `ProjectFieldWithValue`, 2 API definition, 2 P2 readOnly) | Tasks/Expected Files complete; no production code change |
