# Requirement Specification: workspace-field-metadata
Version: 4 | Status: DRAFT

## 1. Goal and context

Workspace project fields (custom fields) can be created and edited, but they carry no human-readable meaning, and the list endpoint the agent already uses does not tell an agent whether a field is editable or whether it is looking at the current definitions. This feature adds:

- **R1**: a nullable `description` on the workspace field definition, end to end (schema → API → OpenAPI → settings UI).
- **R2**: an agent-facing metadata contract on the existing list endpoint — per-field `description` and `readOnly`, plus a stateless `revision` that lets a client skip re-reading an unchanged list.

The change is workspace-level only. Task-level custom fields, project schema and the create-project API stay as they are (D1 and the frozen principles from the previous session).

Decisions confirmed with the user for this spec:

- Revision transport: response body stays the current array; revision is returned in the `ETag` response header as `<workspaceId>:<maxUpdatedAtMs>-<count>`, and the client may send the same value back as `?revision=` (or `If-None-Match`). No body wrapper.
- Description normalization: trim both ends; empty after trim → `null`; max 500 characters, longer → `400`.
- Empty workspace revision: `<workspaceId>:0-0`.

## 2. User stories

- As a workspace admin, I want to write a short description for each project field, so that teammates and agents know what the field means.
- As an agent, I want one call that returns each field's meaning, required flag, options, hidden options, default value, description and whether it is read-only, so that I can fill project fields correctly without guessing.
- As an agent, I want a cheap way to know the definitions did not change, so that I do not re-fetch them on every task.
- As a workspace member, I want to see a field's description in settings, so that I understand what it is for before editing.

## 3. Actors and roles

- Workspace member with `workspace:read` — reads the field list (and therefore the metadata).
- Workspace member with `workspace:manage_settings` — creates/updates fields, including description.
- External agent (API key / skill) — reads metadata, caches revision, writes project field values through existing endpoints.

## 4. Business rules

| ID | Rule |
|---|---|
| BR-01 | `description` exists only on `workspace_custom_field_definition`; it is never mirrored to `custom_field_definition` (task-level) and does not change project schema (D1). |
| BR-02 | `description` is nullable, optional in requests, and has no backfill; the migration only adds the nullable column. |
| BR-03 | Normalization: `description.trim()`; result `""` → `null`; value longer than 500 characters after trim → `400`. `null` clears it. |
| BR-04 | `description` is allowed on every field type, including `formula`; it is metadata, not a value. |
| BR-05 | The list response keeps its current array body and adds `description` to each item and `readOnly` (`true` only for `formula`, otherwise `false`). |
| BR-06 | Revision per workspace is stateless and workspace-scoped: `<workspaceId>:<max(updatedAt) in epoch milliseconds>-<field count>`; an empty workspace returns `<workspaceId>:0-0`. It changes when a field is created, deleted or updated. |
| BR-07 | Revision is returned in the `ETag` header (`"<revision>"`). If the request supplies the current revision via `?revision=` or `If-None-Match`, the response is `304` with an empty body and the same `ETag`. When both are present the query value wins; the header is only used when the query is absent. Any mismatch, missing value or malformed value returns the normal `200` array. |
| BR-08 | Authentication and authorization do not change: list = `workspace:read`; create/update = `workspace:manage_settings`. |
| BR-09 | `readOnly` is advisory metadata for agents. The server still rejects a `PATCH` that changes a formula field's type/required/default/options exactly as today; no new permission model. |
| BR-10 | No server-side cache is added; `revision` is only a signal. Caching is the client's responsibility and is not enforced by the API. |
| BR-11 | The repo must not seed or hardcode any deployment-specific field (names, options, conditional `PRODUCT` logic). |
| BR-12 | Existing clients must keep working: the web fetcher and any agent code that expects a bare array keep receiving one. |
| BR-13 | Revision granularity is per mutation: creating fields one by one changes the revision on every create (the count changes), deleting changes it, and each update changes it. There is no batching, debounce or "setup window"; a client that cached before a bulk field setup sees a mismatch and refetches once afterwards. |

## 5. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Add nullable `description` (text) to `workspace_custom_field_definition` via a generated Drizzle migration that applies safely to existing installations. | Must |
| FR-02 | `createProjectFieldBody` and `updateProjectFieldBody` accept optional nullable `description`; response schema `projectFieldDefinitionSchema` includes it; `toProjectFieldDefinition` passes it through. | Must |
| FR-03 | Create and update normalize `description` per BR-03 and store it; clearing sends `null`/empty and stores `null`. | Must |
| FR-04 | Regenerate `apps/docs/openapi.json` with `pnpm openapi:check:fix`; document the `ETag` response header and the `304` response on the list route. | Must |
| FR-05 | Settings dialog (create/edit) has a Description textarea with a label, helper text and the 500-character limit; it loads and saves the value. | Must |
| FR-06 | Project Fields settings table shows the description as helper text or tooltip on each field row, with a localized "no description" state. | Must |
| FR-07 | List endpoint returns `revision` in `ETag`, accepts `?revision=` and `If-None-Match`, and answers `304` with an empty body on an exact match. | Must |
| FR-08 | List endpoint items include `readOnly` (`true` iff type is `formula`). | Must |
| FR-09 | All new user-facing copy is added as static i18n keys under `settings:workspaceProjectFields.*` (en-US source), then `pnpm i18n:check`. | Must |
| FR-10 | Tests: unit tests for description normalization/validation and revision format; API tests for create/update/response/description clearing; API tests for revision change on create/update/delete, `304` on match, `200` on mismatch, and `readOnly`. | Must |

## 6. Non-functional requirements

- **Compatibility**: no breaking change to the list body (BR-12); migration is additive and nullable; existing rows stay valid.
- **Performance**: list does one query for fields and computes revision from the same rows (no extra round trip, no cache store). Revision computation must stay O(n) over the returned rows.
- **Security**: workspace scoping and permissions unchanged; `304` must only be reachable for a workspace the caller can read; no data leak through headers.
- **Accessibility**: textarea has a visible label and helper text; description display is reachable by keyboard/screen reader (not title-only).
- **Compatibility**: OpenAPI 3 contract stays valid; `pipelines`/clients generated from it must accept the new optional properties and the header.
- **i18n**: no hardcoded user-facing strings.
- **Resource limits**: heavy checks (typecheck/build/integration) run on Fork CI, not locally (WSL ~9.7 GB).

## 7. Edge cases

- Workspace with zero fields → `ETag: "<workspaceId>:0-0"`; first create changes it to `<workspaceId>:<ts>-1`.
- Two workspaces with the same field count and the same newest timestamp still get different revisions because the workspace id is part of the value; a revision sent to the wrong workspace never matches.
- Deleting the newest field → count drops, so revision changes even if the max timestamp stays.
- Creating fields one by one (for example a setup flow creating 13 fields) → the revision changes after every successful create; any fetch in between returns the then-current snapshot and a fresh revision. The client's cached revision from before setup stops matching and is refreshed after the last create.
- Updating the newest field within the same millisecond as the current max → revision can stay identical (1 ms window). Accepted: field edits are human-paced; not solved by a second mechanism. Documented here so the test does not depend on sub-millisecond timing.
- Description sent as whitespace only → stored `null`.
- Description of exactly 500 characters → accepted; 501 after trim → `400`.
- Description on a formula field → accepted (BR-04).
- `?revision` with quotes (`"123-4"`), without quotes (`123-4`), or with a malformed value → quotes are normalized; malformed falls back to `200`.
- `If-None-Match: *` or a list of ETags → only an exact single-value match produces `304`.
- Update that touches only description → `updatedAt` changes (revision changes) but field values/project data do not.
- Task-level custom fields and project create/move endpoints → unchanged behavior.
- Two workspaces with the same fields → revisions are computed per workspace and independent.

## 8. Acceptance criteria

| ID | Verifiable criterion | Linked FR |
|---|---|---|
| AC-01 | `pnpm --filter @kaneo/api db:generate` produces an additive migration adding nullable `description`; it applies on a database that already has fields. | FR-01 |
| AC-02 | `POST /project-field/` with `description: "  hello  "` returns 200 and the stored/returned description is `"hello"`. | FR-02, FR-03 |
| AC-03 | `PATCH /project-field/{id}` with `description: "..."` updates it; with `description: null` or `""` clears it to `null`; a 501-char value returns 400. | FR-02, FR-03 |
| AC-04 | `GET /project-field/workspace/{workspaceId}` returns the unchanged array shape, each item with `description` and `readOnly`; formula items have `readOnly: true`, others `false`. | FR-05, FR-08 |
| AC-05 | The list response carries `ETag: "<workspaceId>:<maxUpdatedAtMs>-<count>"`; an empty workspace returns `<workspaceId>:0-0`. | FR-07 |
| AC-06 | Repeating the GET with the returned revision (query or `If-None-Match`) returns `304` with an empty body when nothing changed, and `200` with the full array after any create/update/delete changes the revision. | FR-07 |
| AC-07 | `pnpm openapi:check` passes and `apps/docs/openapi.json` contains `description`, `readOnly`, the `ETag` header and the `304` response. | FR-04 |
| AC-08 | In settings, create/edit shows a Description textarea with helper text and 500-char limit; the table row shows the description (or the localized empty state); `pnpm i18n:check` passes. | FR-05, FR-06, FR-09 |
| AC-09 | Unit + API tests for the above pass; scoped typecheck of `@kaneo/api` and `@kaneo/web` passes; Fork CI is green on the branch/draft PR. | FR-10 |
| AC-10 | No deployment-specific field names/options/conditions exist in the repo diff. | BR-11 |
| AC-11 | Task-level custom field code and `custom_field_definition` schema are untouched in the diff. | BR-01 |

## 9. Out of scope

- Task-level custom fields (`custom_field_definition`) and any mirroring between workspace and task fields.
- Project schema changes, changing the create-project API (the 2-step flow), or seeding fields.
- A server-side cache, webhooks or events dedicated to revision; the existing realtime events are unchanged.
- Pagination, filtering or a new separate metadata route.
- Reworking the Project Fields settings page design beyond the description textarea/helper.

## 10. Open questions

(none — the three contract questions were answered by the user: ETag transport, trim/500 normalization, `<workspaceId>:0-0` empty revision. Confirmed again on 2026-12-13: `description` stays optional everywhere; no UI-only or database requirement.)

## 11. Change history

| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-13 | Initial spec from the frozen R1/R2/R3 requirement | First draft for G1 |
| 2 | 2026-12-13 | G1 feedback: removed R3 (outside repo) from the spec; made revision granularity explicit for fields created one by one (BR-13 + edge case) | Scope narrowed to R1/R2 |
| 3 | 2026-12-13 | Review finding: scope the revision with `workspaceId` so two workspaces can never share an ETag (BR-06, BR-07, AC-05) | API contract value changes; no client behaviour change |
| 4 | 2026-12-13 | Review round 2: query `?revision=` takes precedence over `If-None-Match`; description confirmed optional everywhere | Clarifies conditional-request behaviour |
