# Phase 05 — Persona Experience: P01 Guest — edge and gap checks

- **Phase:** 05 (Persona Experience)
- **Date:** 2026-11-29
- **Personas:** P01 — Guest requester (external), role `guest` (empty, large-list
  and privacy variants)
- **URL:** http://localhost:5173/dashboard/workspace/Xqd7nh8dagAunFI9EeNRAJkFdsUPj4Ms/my-requests
  (project scope: .../project/ks2xra6zimrj3q7vqbx6s9h8/requests)
- **Accounts:** uxr.empty@test.local (0 requests, 1 project),
  uxr.guest2@test.local (105 requests, Client portal), uxr.guest@test.local
  (8 requests, Website refresh; second guest for privacy)
- **Environment:** local test instance (web :5173, API :1337), disposable data
- **Method:** browser (agent-browser, sessions `uxempty01`, `uxguestgap01`,
  `uxguestpriv01`), real clicks; no product code touched, no commits

## Results

| Scenario | Result | Observation | Evidence |
|---|---|---|---|
| SC-G01 Empty portal | **Issue** | Summary and all groups are correctly absent, "New request" is visible and opens a one-project form, but the only empty copy is "No requests yet" — it does not explain what a request is or what happens next. | `evidence/guest-edge/sc-g01-empty/step-01-empty-portal.png`, `step-02-new-request-dialog.png` |
| SC-G08 Large list | **Pass** | First page is 100 of 105 with "Show all 105 requests"; one click appended REQ-101…105, kept the scroll position (scrollTop 4754 → 4754), and produced no duplicate rows. | `evidence/guest-edge/sc-g08-large-list/step-01-list-first-page.png`, `step-02-scrolled-before-load.png`, `step-03-after-show-all.png` |
| SC-G10 Privacy boundary | **Pass** (note) | The other guest's request URL silently redirected to the visitor's own `/my-requests`; the API returned `404 {"message":"Not found","code":"NOT_FOUND"}`; no title, name or count from the other guest appeared. | `evidence/guest-edge/sc-g10-privacy/step-01-own-request-detail.png`, `step-02-other-guest-request-not-found.png` |
| SC-G12 Project scope vs all projects | **Pass** (partial) | `/my-requests` showed 105 / 105; the Client portal-scoped page showed the same 105; Website refresh showed 0 / "No requests yet". Counts never mixed. Scope is only visible in the breadcrumb, not the page heading. | `evidence/guest-edge/sc-g12-project-scope/step-01-guest-project-requests.png`, `step-02-guest-other-project-empty.png` |

## Issues in detail

### SC-G01 — the empty portal does not explain itself

- Steps: signed in as uxr.empty (no requests, project access = Website
  refresh), opened `/my-requests`; then opened "New request".
- Working as expected: the summary row and the three groups are not rendered at
  all, so nothing announces "0"; "New request" is the only action and it opened
  the dialog; the project picker offers exactly one project ("Website refresh");
  "Send request" is disabled until a title exists.
- Expected: an empty state that says what an intake request is and how to
  start (BR-08/FR-09 intent: summary and groups hidden, but the empty state
  should orient a first-time external requester).
- Actual: a single muted line, "No requests yet", between the heading and the
  bottom of the page. Nothing mentions requests, projects or the button.
- Requirement: SC-G01; BR-08/FR-09.
- Severity: **low** — the CTA is present and works; only the orientation copy is
  missing.

### SC-G10 — note: privacy holds, but the denial is a silent redirect

- Steps: as uxr.guest2 opened REQ-1 in Client portal and copied
  `/project/ks2xra6zimrj3q7vqbx6s9h8/requests/q2df9zbgf143i0nwgj726y48`; as
  uxr.guest opened that URL.
- Working as expected: the URL was replaced with the signed-in guest's own
  `/my-requests`; API GET returned 404 "Not found"; no other guest's request
  title, project counts or activity appeared. The sidebar still offered only My
  requests and Settings.
- Observation (not an issue by the scenario's criteria): there is no
  not-found surface or message; the browser simply lands on the visitor's own
  list, so the guest cannot tell whether the link was invalid or forbidden.
- Requirement: SC-G10 ("not-found, not forbidden with details").
- Severity: **low** if counted as an issue.

### SC-G12 — note: scope is not named in the page heading

- Numbers: all-projects `/my-requests` → 105 total, 105 active, Waiting 105
  (100%), In progress 0, Awaiting 0. `/project/ks2xra6zimrj3q7vqbx6s9h8/requests`
  → identical 105 and the same list. `/project/dl22mqir8ojaidrwximh6kve/requests`
  → "No requests yet" (this guest owns 0 of the 8 Website refresh requests).
- Working as expected: project-scoped counts covered only that project, and
  switching between the two project URLs never showed a request from the other
  project. The 0 page stayed empty.
- Observation: both scoped pages use the h1 "My requests" and the same
  "Overview" copy; the project name appears only in the breadcrumb. Since this
  guest has all 105 requests in one project, the "≥ either project" relation
  cannot be exercised (the other project is 0).
- Requirement: SC-G12/BR-02.
- Severity: **low** if the heading is treated as a scope affordance.

## Hypotheses (not verified)

1. The empty state reuses one shared "No requests yet" key across the portal,
  filters and staff lists, so the true-empty case has no dedicated copy.
2. Synthetic rows for guests are built from the project-scoped route, which is
   why the scoped URL renders the portal list but keeps the generic heading.
3. Out-of-scope request URLs are resolved by the guest portal route guard,
   which redirects to `/my-requests` before any not-found view can render.

## Data changed

None. No request was created, changed or deleted; the privacy check only opened
pages; "Show all" only expanded the list in the browser.
