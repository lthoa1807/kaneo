# G4 review: ponytail

Scope: the whole feature branch, `git diff origin/main...HEAD` (131 files, ~16k
insertions; code only — docs, locales and the drizzle snapshot excluded).
Read: the API intake controllers (`assign`, `list`, `get`, shared actor), the
assignee select, the guest guard and the summary; plus the phase execution
reports and the existing integration tests. Load assumed: a self-hosted
workspace with tens of staff and up to a few hundred intake requests per
project, one API instance (optional Redis) — the stated product scale.

What this change does: rebuilds the guest request portal and the staff intake
queue — clearer copy, mobile/keyboard reachability, a four-group legend with a
finished filter, a staff-only request detail with lifecycle actions, request
assignment, a read-only scope for viewers, and a guard that keeps guests out of
staff routes. The list endpoint now classifies the caller (manager, reader,
guest) and scopes counts and rows through project access; assignment is the one
new write path.

## Must fix

1. **Loading summary is 34 px taller than the loaded one** (`apps/web/src/components/intake/intake-summary.tsx:L165-180`)
   - **What this is:** While the counts load, the overview card renders skeleton rows instead of the legend and donut.
   - **Problem:** Measured on the dev app at 1280 px: 249 px while loading, 215 px with data. AC-15 allows 4 px. Everything below the card jumps when the data lands, which is exactly what the criterion exists to prevent. At 375 px both states are 361 px, so it is a desktop-only shift.
   - **Fix:** Render the skeleton inside the same markup as the legend — one `ul` of six `li` rows, the 1 px divider row included, instead of four `h-8` skeletons plus `my-1 h-px` plus a fifth. Same structure means the same height by construction, and one test can assert both states share the row count.
   - **If we skip it:** The screen jumps by 34 px on every first load and after a filter change; the acceptance criterion stays unmet.

2. **A new request is not the first row of its group** (`apps/api/src/intake/controllers/list-intake-requests.ts:L196-202`)
   - **What this is:** The list orders open requests by `createdAt` ascending — "longest waiting on top".
   - **Problem:** AC-15 also says a created request is the first row of its group. With ascending order, a request the guest just sent appears at the bottom of "Needs review"; an older waiting request sits above it. P4 chose oldest-first on purpose and never checked this clause, so the shipped behaviour and the criterion disagree.
   - **Fix:** Decide one. Either the criterion is obsolete (the queue should show the longest wait first) and the AC is amended at the next gate, or the list orders newest-first within a group. Do not guess: this changes what staff see first.
   - **If we skip it:** The owner signs off on a criterion that the product contradicts; a guest who sends a request may not see it without scrolling.

## Should fix

3. **The user docs describe a different portal** (`apps/docs/core/functional/guest-requests.mdx:L54-70`)
   - **What this is:** The page documents groups as "Needs triage", "Awaiting guest" and "Closed", and never mentions the request assignee.
   - **Problem:** The shipped UI and API say "Needs review", "Awaiting confirmation" and "Completed or declined", and P5 added assign/clear on a triaged request plus the assignee column. A reader following the doc looks for labels that no longer exist and cannot find a feature they can use.
   - **Fix:** Three label swaps and one short paragraph on assignment. No code.
   - **If we skip it:** Support answers the same questions by hand, and the assignee feature is effectively undiscoverable.

## Nice to have

4. **`status` is forced through a `never` cast** (`apps/api/src/intake/controllers/list-intake-requests.ts:L124`)
   - **What this is:** `eq(intakeRequestTable.status, filters.status as never)`.
   - **Problem:** The cast silences the column type instead of proving the value is one of the eight statuses. The value does come from the Zod query schema, so nothing is broken today; the cast just hides a future mismatch.
   - **Fix:** Type `ListFilters.status` as the request status union (or reuse the schema's inferred type) and drop the cast.
   - **If we skip it:** A new status added to the union will not fail here, and the query silently accepts anything.

Verdict: fix 1 and decide 2 before acceptance.

Lean: -0 lines; the code itself is lean — the extracted actor and group helpers each
have several callers, and the new tests cover the risky paths (assignment rules,
viewer scope, guest isolation).

Not checked: the mobile app (`apps/mobile`) and the MCP package were not exercised;
the 100+ request density of AC-37 has no dev fixture.
