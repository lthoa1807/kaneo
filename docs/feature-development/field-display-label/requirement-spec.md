# Requirement Specification: field-display-label
Version: 4 | Status: DRAFT (G1 amendment pending)

## 1. Goal and context

Workspace custom field definitions have one string, `name`, which is both the machine key used by agents, CSV headers and external logic (`CONTRACT_NUMBER`, `MS_INSTALL_ACC_PLAN`) and the label rendered in the UI. As a result, the UI shows raw keys, and the projects table columns and settings rows truncate most of them.

The fields in scope are the **workspace-level** definitions (`workspace_custom_field_definition`): project data such as the contract fields, rendered in the workspace field settings, the workspace projects table, project settings values and the CSV export. Task-level custom fields (`custom_field_definition`) are a separate, project-scoped system; they are not touched by this feature.

This feature separates the two concerns:

- **R1**: a nullable `label` (display name) on `workspace_custom_field_definition`, end to end (schema → API → OpenAPI → settings UI). Human-facing web views render `label ?? name`; machine consumers keep `name`.
- **R2**: when a person types a display name in the web field dialog, the machine key is derived automatically (uppercase, diacritics stripped, words joined with `_`), pre-filled and still editable. The API contract is unchanged: `name` stays required, so agents and existing clients keep working.

The change is workspace-level definitions only. Values stay keyed by `fieldId`, so labels and even key renames never touch stored values. No deployment-specific field (name, option, condition) is seeded or hardcoded.

Decisions confirmed with the user for this spec:

- `name` = machine key (unique per workspace, what agents, formulas and JSON clients read); `label` = human display only.
- `label` cap: 80 characters after trim.
- The web dialog requires a display name when creating a field; editing an existing field keeps it optional so the key-only fields stay editable.
- A PATCH that omits `label` keeps the current value; `null` or an empty string clears it.
- CSV/table export header follows the human display rule (`label ?? name`); the JSON API keeps `name`.
- Scope: workspace fields only. The project-scoped task custom fields keep using `name` and are out of scope (confirmed 2026-12-14).
- Mobile app adopts the display name in a follow-up, not in this feature.

**G1 amendment (2026-12-14):** v3 wrongly listed the task properties rail/chips and task filters as display sites. Those read `custom_field_definition` (project-scoped task fields), not the workspace definitions this feature changes. The surfaces below were corrected; the user confirmed the workspace-only scope. The amended spec needs the G1 re-approval attached to the G3 review.

## 2. User stories

- As a workspace manager, I want each field to have a human display name, so that the workspace field settings, the projects table and project settings read `Số hợp đồng` instead of `CONTRACT_NUMBER`.
- As a workspace manager, I want the key generated from the display name while I create a field, so that I do not have to invent an identifier by hand.
- As a workspace manager, I want to override the generated key, so that keys stay stable and match the naming used by agents and reports.
- As an agent or external client, I want `name` to keep its current meaning and uniqueness, so that my field lookups and CSV mappings do not change.
- As a workspace member, I want old fields without a display name to keep working exactly as today, including editing them without being forced to add a label.

## 3. Actors and roles

- Workspace member with `workspace:read` — sees the display name in the projects table and project settings values.
- Workspace member with `workspace:manage_settings` — creates and edits fields, including the display name and the key.
- External agent / API client (MCP, skill) — reads/writes definitions by `name`; may ignore `label`.

## 4. Business rules

| ID | Rule |
|---|---|
| BR-01 | `label` is a new column on `workspace_custom_field_definition` only; it is not added to the task-level `custom_field_definition` and does not change project schema. |
| BR-02 | `label` is nullable, optional in requests, and has no backfill. Existing rows keep `label = null` and render exactly as today. The migration only adds the column; no unique constraint. |
| BR-03 | Normalization: `label.trim()`; empty after trim → `null`; longer than 80 characters after trim → `400`. |
| BR-04 | Display rule in web views: render `label` when it is non-null and non-empty, otherwise `name`. Machine consumers (API responses, MCP output, agent lookups) keep using `name`. |
| BR-05 | Key derivation (web create dialog): from the typed display name, `NFKD` normalize → strip combining marks → map `đ`/`Đ` to `d`/`D` → uppercase → replace every character outside `[A-Z0-9]` with `_` → collapse repeated `_` → trim edge `_` → empty result becomes `FIELD` → cap at 50 characters. Example: `Số hợp đồng` → `SO_HOP_DONG`; `Contract number` → `CONTRACT_NUMBER`. |
| BR-06 | The derived key pre-fills the key input only while the person has not edited the key; editing the display name after that never overwrites a hand-edited key. The key input stays editable and is sent as `name`. |
| BR-07 | On create the API still requires `name`; `label` alone is not a valid create payload. The web dialog always sends both. Agents calling the API without `label` keep the current behavior. |
| BR-08 | `name` remains unique per workspace (existing case-sensitive constraint and `409` message); `label` is not unique — two fields may share a display name. A derived key that collides fails with the existing duplicate message and the person edits the key; no automatic `_2` suffix. The existing case-variant possibility (`Foo` vs `foo` through the API) is unchanged by this feature. |
| BR-09 | Key renames and label edits do not move values: values are joined by `fieldId`. Renaming the display name never changes `name`; changing `name` explicitly still keeps formulas valid because formulas store `fieldId`s. |
| BR-10 | Both create and update accept `label`; response items include `label`; a label change bumps `updatedAt`, so the existing list revision / `ETag` contract changes as it does for any update. |
| BR-11 | Permissions and workspace scoping are unchanged: list = `workspace:read`, create/update = `workspace:manage_settings`. |
| BR-12 | `label` is allowed on every field type, including `formula`; `readOnly` and formula behavior are unchanged. |
| BR-13 | The repository must not seed, hardcode or special-case any deployment's field names, labels or options. |
| BR-14 | CSV/table export header follows BR-04 when the selected columns have distinct display names. If two selected fields share a display name, their headers become `<label> (<name>)` so the file stays unambiguous. A field without a label keeps `name`. Existing cell guarding (`guardCell`/`csvCell`) applies to the header as today. |
| BR-15 | The web create dialog requires a display name. Editing an existing field does not: an empty display name saves `null` and the UI falls back to `name`. The API never requires `label`. |
| BR-16 | On update, an omitted (`undefined`) `label` keeps the stored value; only `null` or an empty/whitespace string clears it to `null`. This mirrors `description` and keeps old PATCH clients from wiping labels. |

## 5. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Add nullable `label` (text) to `workspace_custom_field_definition` through a generated Drizzle migration that applies safely to existing installations. | Must |
| FR-02 | `createProjectFieldBody` and `updateProjectFieldBody` accept optional nullable `label`; `projectFieldDefinitionSchema` includes `label: string \| null`; `toProjectFieldDefinition` passes it through; the web `ProjectFieldDefinition` type gains `label`; regenerate `apps/docs/openapi.json`. | Must |
| FR-03 | Create and update normalize `label` per BR-03 and BR-16; `null`/empty clears it, omitted keeps it. | Must |
| FR-04 | Workspace field dialog: a required "Display name" input on create (optional on edit) is the primary name field; the existing name input becomes the key, auto-filled per BR-05/BR-06, monospace, with helper text explaining that the key is what agents and reports use. | Must |
| FR-05 | Workspace field settings row: display name as the primary title; when `label` is set, show the key as secondary muted monospace text. | Must |
| FR-06 | Web render sites use the display rule BR-04: workspace field settings, projects table columns/menu/filter/`aria`, project settings field values, and the formula usage/delete dialog (which receives `label` per FR-11). Task-level custom fields are not part of this list. | Must |
| FR-07 | All new user-facing copy is a static i18n key under `settings:workspaceProjectFields.*` (en-US source), synced to every locale with `pnpm i18n:check:fix`; `pnpm i18n:check` passes. | Must |
| FR-08 | Tests: key derivation (Vietnamese including `đ`, English, punctuation-only, length cap), display fallback, CSV header with unique and duplicate labels; API tests for create/update/normalize/clear/omit; web dialog tests for auto-fill, "manual edit wins", and create-required/edit-optional; web type fixtures updated. | Must |
| FR-09 | Mobile app and MCP output are out of scope in this change; they keep reading `name` and will show the key until a follow-up adopts `label`. | Should (documented) |
| FR-10 | The API CSV serializer (`serializeProjectFieldCsvHeader`) applies BR-14; this is an API change, not a web change. | Must |
| FR-11 | `dependentProjectFormulaSchema` gains `label: string \| null` so `GET /api/project-field/{id}/usage` can render the display name in the delete dialog. | Must |

## 6. Non-functional requirements

- **Backward compatibility**: additive nullable column, optional request field, list body retains every existing property; existing agents/clients see no behavior change. `name` stays required.
- **Data safety**: no backfill, no rewrite of existing names or values; no deployment-specific seed data; a PATCH without `label` never clears it.
- **Performance**: label is read from the same rows; no extra query and no change to revision computation cost. Display fallback is a pure function in the web layer.
- **Accessibility**: display name is visible text, not tooltip-only; the key is secondary but still reachable.
- **i18n**: derived keys are ASCII by design; display names accept any Unicode (Vietnamese included).
- **Resource limits**: heavy checks run on Fork CI; local work stays focused (WSL ~9.7 GB).

## 7. Edge cases

- Existing workspace with 13 key-only fields: all keep `label = null` and render exactly as today; the edit dialog opens with an empty display name and still saves.
- Display name with Vietnamese diacritics (`Số hợp đồng`) → key `SO_HOP_DONG` (including `đ` → `D`); display name that is punctuation/emoji only → key `FIELD`.
- Derived key collides with an existing key → existing `409` duplicate message; the person edits the key; values are unaffected.
- Case-variant keys (`contract_number` created by an agent vs `CONTRACT_NUMBER` derived by the web) are still possible through the API because the unique index is case-sensitive; the web duplicate check remains case-insensitive. Pre-existing limitation, documented, not changed here.
- Person types the display name, then edits the key, then edits the display name again → the key keeps the hand-edited value.
- Display name cleared while editing → `label = null`, UI falls back to the key.
- PATCH from an old client or agent without `label` → stored label unchanged.
- Two fields with the same display name → allowed; both keep distinct keys; CSV headers disambiguate with `label (name)`.
- Label longer than the cap → inline error in the dialog, `400` from the API.
- Label edit on a formula field → allowed; formula behavior and `readOnly` unchanged.
- Key rename through the dialog → allowed (existing API capability); stored values survive, but external logic that matches the old key must be updated by the owner.
- Two long display names that share the first 50 derived characters → same key, duplicate error; the person edits the key.
- Empty workspace or cached revision: a label change bumps `updatedAt`, so the next list request with the old revision returns `200`, not `304`.
- Task-level custom fields (`custom_field_definition`) are untouched: they keep showing their `name` in task views and filters.

## 8. Acceptance criteria

| ID | Verifiable criterion | Linked FR |
|---|---|---|
| AC-01 | Migration adds `label` nullable; existing rows have `label = null`; no other column changes. | FR-01 |
| AC-02 | `POST`/`PATCH` accept `label`, trim it, store `null` for empty, reject over-cap with `400`, include it in responses, and keep the stored label when a PATCH omits it. | FR-02, FR-03 |
| AC-03 | `pnpm openapi:check` passes with `label` documented on the definition schema, both request bodies, and the usage dependent-formula schema. | FR-02, FR-11 |
| AC-04 | In the web dialog, typing `Số hợp đồng` fills the key with `SO_HOP_DONG`; hand-editing the key stops further auto-fill; create requires a display name; editing an existing label-less field does not. | FR-04 |
| AC-05 | Settings row shows the display name as the title and the key as secondary text when both exist. | FR-05 |
| AC-06 | Workspace field settings, projects table columns/menu/filter/`aria`, project settings values and the usage/delete dialog show `label ?? name`; a `label = null` field still shows its key. | FR-06 |
| AC-07 | `pnpm i18n:check` passes with every locale synced; no hardcoded English in JSX. | FR-07 |
| AC-08 | Focused unit/API/web tests from FR-08 pass. | FR-08 |
| AC-09 | CSV header uses the display name when set; two fields with the same display name export as `label (name)`; a label-less field exports `name`. | FR-10 |
| AC-10 | `GET /api/project-field/{id}/usage` dependent formulas include `label`, and the delete dialog renders it with the `label ?? name` fallback. | FR-11 |
| AC-11 | Task views and task filters are unchanged: they still render the task-level field names. | BR-01 |

## 9. Out of scope

- Task-level custom fields (`custom_field_definition`): the separate project-scoped system used by task cards, the task panel and task filters keeps its current behavior and has no label.
- Backfilling labels for existing fields (managers set them in the UI; no migration script).
- A separate immutable "key" column: `name` stays the key.
- Per-project label overrides, localized labels per language, or label uniqueness rules.
- Mobile app and MCP adopting `label` (follow-up; they keep showing `name`).
- Renaming or re-keying existing fields automatically, and any change to formulas, values, permissions, intake, or project creation.
- Changing the case-sensitive unique index on `name` or adding case-insensitive uniqueness enforcement on the server.
- Any change to the agent-facing metadata contract (`description`, `readOnly`, `ETag`/`304`) shipped in `workspace-field-metadata`.

## 10. Open questions

None. Resolved with the user: label cap 80; CSV header uses the display name; display name required when creating in the web dialog; workspace fields only; mobile deferred. Spec review findings applied in v3; v4 corrects the display surfaces.

## 11. Change history

| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-14 | Initial draft from the UI-name discussion | — |
| 2 | 2026-12-14 | Resolved four open questions (cap 80, CSV header, web-required label, mobile deferred) | BR-03, FR-04, section 10 |
| 3 | 2026-12-14 | Ponytail review findings: `đ` mapping, create-only required label, PATCH omit semantics, CSV duplicate headers, API-side CSV, usage label, case-variant note | BR-05, BR-08, BR-14–16, FR-03/04/06/10/11, AC-02/04/09/10 |
| 4 | 2026-12-14 | Scope correction: workspace fields only; task views/filters removed from FR-06/AC-06, AC-11 added, task fields listed out of scope. User confirmed the scope; G1 amendment attached to the G3 review | FR-06, AC-06, AC-11, section 9 |
