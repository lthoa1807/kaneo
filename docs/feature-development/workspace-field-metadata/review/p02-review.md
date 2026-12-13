# P2 Code Review — Agent metadata: readOnly + revision

Reviewed the working-tree diff against base `2b51a41f22e72a8f900373f6d5cea8e506d302b0` with OCR delegation mode (no LLM). Findings mirror `review/p02-ocr.json`.

## Verdict

No Critical, High or Medium findings. One round; nothing to fix before the user review.

## Checklist

| Area | Result | Evidence |
|---|---|---|
| Correctness | Pass | Revision is `<workspaceId>:<newestUpdatedAtMs>-<count>` and `:0-0` for an empty workspace (unit + integration). A matching query or `If-None-Match` returns `304` with an empty body and the same ETag; the query wins when both are present; stale, empty, `*` and malformed values return `200`. |
| readOnly | Pass | Derived in the mapper (`type === "formula"`), never stored; integration asserts `[false, true]` for text + formula. |
| Security | Pass | Workspace middleware still runs before the handler, so a `304` cannot bypass authorization. The revision only exposes the workspace id (already in the URL), a timestamp and a count to callers that already have `workspace:read`. |
| Performance | Pass | No extra query; the revision is computed in memory from the rows already fetched. |
| Maintainability | Pass | Revision logic is one small pure module with its own tests; the route stays thin. |
| Compatibility | Pass | Body is still a bare array; no database change; clients that never send a revision always get `200`. |
| Test coverage | Pass | New unit file (5 tests, red first), two integration blocks (readOnly, revision lifecycle: empty → create → update → delete, query/header precedence, empty and `*` values). |

## Accepted low findings

1. Header schema uses the plain OpenAPI object because Zod header schemas do not typecheck in `@hono/zod-openapi`.
2. Multi-value `If-None-Match` never matches; BR-07 permits the `200` fallback.
3. Integration test sleeps 5 ms before the update to dodge the known 1 ms revision collision (BR-06).

## Verification gaps

- Web typecheck left to Fork CI (the added `304` may widen the typed client).
- OpenAPI was generated directly with `tsx` because the wrapper hits the WSL `EBUSY` trap.
