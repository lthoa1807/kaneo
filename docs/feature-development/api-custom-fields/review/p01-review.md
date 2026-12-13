# Code Review: P1 - Create project with custom field values

Reviewer: agent (Open Code Review delegation mode) | Date: 2026-12-13
Source: `review/p01-ocr.json`

## Findings

| ID | Severity | Finding | Status |
|---|---|---|---|
| M1 | Medium | `typecheck` and `openapi:check` cannot run locally (tsc execve EBUSY); openapi regenerated manually via the export script and diffed. | **Resolved** — Fork CI run 49075962067 on `29fbafc70`: Typecheck, "Check the API reference against the routes" (openapi:check), Lint, Build, web unit tests and all 4 API integration shards succeeded (PR #39) |
| L1 | Low | Unknown fieldId returns 404 (existing endpoint behavior) while plan AC2 says 400. | Accepted — note to user, plan not edited |
| L2 | Low | Sequential per-field upserts inside the transaction (max 50). | Accepted — single connection, order matters |
| L3 | Low | New test does not cover 404/formula/cap/duplicate branches. | Accepted — those reuse the tested validator |
| L4 | Low | No realtime event per field on create; other clients refetch. | Accepted — matches create behavior, approved plan |

**Critical: 0 · High: 0** — no code fix required from the review.

## Scope check

All modified files fall within the P1 scope. `AGENTS.md` and `DEV_RUNBOOK.md` are the
declared baseline dirty files and were not touched by this phase.

## Manifest check (delegation rule)

- Typos / dead code / commented-out code: none.
- Duplication: the value-writing body moved into one helper; no copy left behind.
- Hardcoding: `max(50)` is an explicit body cap, documented in the plan and OpenAPI.
- `var` / loose equality / `any` / nested ternary: none introduced.
- Null checks: `fields ?? []`, `current?.value ?? null`, `written?.value ?? null` preserved.
- Async: sequential awaits are the correct semantics inside one transaction; no unhandled promise.
- Security: field ownership is checked against the project's workspace inside the same
  transaction; no ids or values are exposed in the (suppressed) publish payload.
- React rules: not applicable (API-only change).

## Round 1 feedback from the user (Plannotator)

The reviewer asked to re-check the diff with OCR delegation and a security code review. Both
were run; every point below is a verdict on that request, with code evidence.

**Run:** `ocr delegate preview` (same scope, excludes unchanged), `ocr delegate rule
--background-file execution/p01-brief.md` on the 5 source files (one rule group), plus a
source-first security pass over the P1 trust boundaries. No LLM endpoint used; delegation is
the repository rule.

| # | Point checked | Verdict | Evidence |
|---|---|---|---|
| S1 | Value strings have no length bound; `fields` allows 50 of them, so one request can carry 50× an existing single `PUT .../value`. | Informational, pre-existing | `setProjectFieldValueBody` in `apps/api/src/project-field/schema.ts` already accepts `value: z.string()` unbounded; P1 reuses it. No request body limit exists in this repo (only MCP sets one), so the ceiling comes from the deployment proxy — outside source. Not introduced by P1; amplification only. |
| S2 | Cross-workspace fieldId: can a caller create a project in workspace A with values for workspace B's fields? | Not a bug | `applyProjectFieldValue` looks the definition up with `workspaceId = project.workspaceId`; a foreign or random id returns the same 404 `Project field not found`, so no existence oracle. `insertProject` passes the project's bound `workspaceId`. |
| S3 | Stored XSS through a field value. | Not a bug (pre-existing trust level) | Values were already user-controlled through `PUT /api/project-field/project/{id}/value`; P1 stores the same normalized strings with the same validator. Rendering is unchanged and out of scope. |
| S4 | Formula injection / arbitrary computation. | Intended, safe | `normalizeProjectFieldValue` rejects type `formula` with 400 before any write; caller must filter, as the plan states. |
| S5 | Partial create on rejected value. | Confirmed secure by design | All value writes run inside the caller's transaction; an `HTTPException` aborts it, rolling back project, columns, grant and seeded defaults. Coverage: integration test asserts the project count is unchanged after a 400. |
| S6 | Event payload leak from the value write. | Not a bug | The create path passes a no-op publisher; the wrapper's event carries only `workspaceId`, never project/field ids or values. |
| S7 | Authorization: is `project:create` enough to write values? | Intended | `workspaceAccess.fromBody()` + `requireWorkspacePermission({ project: ["create"] })` + `requireEntitlement` on the create route; setting values is part of creating the project, and field ownership is re-checked in the transaction. |

No confirmed security finding was introduced by P1. The OCR delegation run produced no new
findings beyond M1 and L1-L4 above.

