# Phase 05 — Persona Experience: P03 Viewer (read-only)

- **Phase:** 05 (Persona Experience)
- **Date:** 2026-11-29
- **Persona:** P03 — Viewer, read-only staff (role `viewer`, `intakeRequest:read` only)
- **URL:** http://localhost:5173/dashboard/workspace/Xqd7nh8dagAunFI9EeNRAJkFdsUPj4Ms/intake
  (project tab: .../project/dl22mqir8ojaidrwximh6kve/intake)
- **Account:** uxr.viewer@test.local
- **Environment:** local test instance (web :5173, API :1337), disposable data
- **Method:** browser (agent-browser, session `uxviewer01`), real clicks; direct
  API call made from the signed-in page; no product code touched, no commits

## Results

| Scenario | Result | Observation | Evidence |
|---|---|---|---|
| SC-V01 Read-only list and detail | **Issue** | Viewer sees no intake at all: no Intake item in the sidebar, both intake pages say "No requests yet" (API total 0 while the workspace has 100+), and a direct request URL renders a bare "Not Found". | `evidence/viewer/sc-v01-readonly/step-01-staff-intake-list.png`, `step-02-viewer-detail-direct-url.png`, `step-03-project-intake-tab.png` |
| SC-V02 Direct action attempt | **Issue** | No UI path exists (no row, no detail, no action). Direct `POST /api/requests/qk1…/transition {to:"triaged"}` returned `404 {"message":"Not found","code":"NOT_FOUND"}`, not a permission error; request stayed `new`. | text captured (no screenshot of a fetch response); `step-02-viewer-detail-direct-url.png` for the UI path |
| SC-V03 No intake permission | **Blocked** | No staff account without `intakeRequest:read` is seeded (`viewer` has it); roles were not edited, per instructions. | — |

## Issues in detail

### SC-V01 — a read-only staff role has no read-only intake view

- Expected: a staff viewer can open the workspace intake and a request detail,
  sees demand without triage/deliver/attach controls (or a clearly
  non-interactive explanation), and any copy states the read-only state.
- Actual: `/intake` and the project Intake tab render the heading, the nine
  status chips and **"No requests yet"**. The viewer's sidebar has Home,
  Overview, Inbox, My tasks, Members, Projects — no Intake entry. Opening
  `/requests/qk1lzwh7klgjbblh5bq476l2` (REQ-9, `new`, in Website refresh)
  shows only "Not Found" with the normal staff sidebar. The API call the page
  makes returns
  `{"items":[],"total":0,"counts":{"all":0,"waiting":0,"in_progress":0,"awaiting":0},"page":1,"pageSize":5,"totalPages":0}`
  although 114 requests exist in the workspace and both projects are
  accessible to the viewer (no per-project restriction row).
- Requirement: SC-V01; P03 persona goal ("follow demand without acting").
- Severity: **high** — the role's stated job is impossible, and the empty copy
  asserts there is no demand rather than showing a read-only explanation.

### SC-V02 — the rejection is a 404, not the workspace permission error

- Steps: since the UI hides everything, the action was attempted at the API
  level from the viewer session (request REQ-9, status `new`), body
  `{"to":"triaged"}`.
- Expected: `403` with the workspace permission message; nothing changes.
- Actual: `HTTP 404 {"message":"Not found","code":"NOT_FOUND"}`. Re-reading the
  request afterwards still shows `new`. The same 404 is returned by
  `GET /api/requests/<id>` and `GET /api/requests/<id>/activity`.
- Requirement: SC-V02 expected "API rejects with the workspace error".
- Severity: **medium** — security holds (no change, no data), but a read-only
  staff member is indistinguishable from a non-owner guest and gets no
  actionable error.

### SC-V03 — blocked

- Expected: a staff role without `intakeRequest:read` sees an access gate that
  names the missing access, no sidebar entry, no stack trace.
- Actual: cannot be exercised. Seeded roles: `viewer` (`intakeRequest:read`),
  `member`/`admin` (`read`+`update`+`manage`), `guest`
  (`create`+`read`+`update`). No role lacks intake read. Creating one requires
  editing roles or adding a member with a different role, both out of scope
  here.
- Requirement: SC-V03.
- Severity: **unknown** (untested).

## Hypotheses (not verified)

1. The list endpoint splits actors into "manage holder" and "guest", with no
   branch for read-without-manage staff, so a viewer falls into the
   guest-own-requests scope and gets an empty page (matches the API payload and
   the zero counts).
2. The detail/transition path similarly classifies read-without-manage staff as
   a non-owner guest and converts the permission failure into the generic
   not-found response, which is why a valid staff request URL is "Not Found".
3. The sidebar Intake entry is gated on `intakeRequest:manage`, so a read-only
   role never discovers the portal even if the list were fixed.

## Data changed

None. No request status changed (SC-V02 was rejected), no member or setting
was edited, nothing was deleted.
