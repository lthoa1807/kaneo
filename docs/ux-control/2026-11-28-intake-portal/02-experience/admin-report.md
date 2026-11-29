# Phase 05 — Persona Experience: P04 Workspace admin

- **Phase:** 05 (Persona Experience)
- **Date:** 2026-11-29
- **Persona:** P04 — Workspace admin/owner
- **URL:** http://localhost:5173/dashboard/workspace/Xqd7nh8dagAunFI9EeNRAJkFdsUPj4Ms/members
  (plus workspace intake, project board, account settings)
- **Accounts:** uxr.owner@test.local (admin session); uxr.empty@test.local
  (guest verification, substituting the invited invitee); uxr.disposable@test.local
  (removal target)
- **Environment:** local test instance (web :5173, API :1337), disposable data
- **Method:** browser (agent-browser, sessions `uxadmin01`, `uxempty01`,
  `uxdisposable01`), real clicks; no product code touched, no commits

## Results

| Scenario | Result | Observation | Evidence |
|---|---|---|---|
| SC-A01 Invite a guest | **Issue** (partial) | Guest invite is a separate "Invite guest" action; "All projects" is present but disabled, Selected is the default, zero projects is blocked with "Choose at least one project."; the invitation was sent for Website refresh, but the dialog never summarises what the guest can and cannot see. | `evidence/admin/sc-a01-invite-guest/step-01-invite-guest-dialog.png`, `step-02-all-disabled-no-project-error.png`, `step-03-one-project-selected.png`, `step-04-invitation-created-link.png` |
| SC-A02 Verify the guest view | **Issue** | Substitution: verified with uxr.empty (already a guest) instead of the pending invitee. The portal is correct (My requests only, one project in the form), but a guest can open `/members` (renders "No team members yet") and the workspace settings section (blank/disabled General, Project fields, Labels). | `evidence/admin/sc-a02-guest-limits/step-01-guest-sidebar.png`, `step-02-guest-workspace-settings.png`, `step-03-guest-roles-settings.png`, `step-04-guest-members-direct-url.png` |
| SC-A03 Members list and assignee picker | **Issue** | Members show a "Guest" role badge and guests are absent from the task assignee picker (only Unassigned, Owner, PM, Viewer), but the members list has no role filter or search at all. | `evidence/admin/sc-a03-members-assignee/step-01-members-list.png`, `step-02-assignee-picker.png` |
| SC-A04 Remove guest access | **Pass** | Removal named the account and warned it cannot be undone; afterwards REQ-9 "Legacy enquiry from a former client" stayed in the intake list and detail with its history, and the removed guest signed in to an empty onboarding workspace with no access to the old workspace. | `evidence/admin/sc-a04-remove-guest/step-01-request-before-removal.png`, `step-02-remove-confirm-dialog.png`, `step-03-member-removed.png`, `step-04-request-after-removal.png`, `step-05-removed-guest-signin.png`, `step-07-request-detail-project-intake.png` |

## Issues in detail

### SC-A01 — no "what the guest can and cannot see" summary

- Steps: Members → "Invite guest"; read the form; clicked Send with
  uxr.invitee@test.local and no project; selected "Website refresh"; sent.
- Working as expected: "Invite guest" is a distinct, labelled entry point
  (separate from "Invite member"); the guest form defaults to Selected projects;
  the "All projects" radio is rendered but `disabled`, with the inline note
  "Guests only get access to the projects you choose."; sending with no project
  is blocked inline ("Choose at least one project."); the created invitation
  kept `project_access = selected` with exactly
  `{dl22mqir8ojaidrwximh6kve}` (Website refresh) and the members list shows the
  invitee as `PENDING`, "1 project", "Expires Dec 1, 2026".
- Expected: before sending, the dialog states what the guest can and cannot see
  (portal only, no projects/tasks/members) as the scenario requires.
- Actual: the dialog only says "Choose which projects this person can see" /
  "Only access the projects you choose." Nothing describes the guest's surface
  or its limits; the admin has to know the role model.
- Forced "all" attempt: **not run**. The UI blocks it (disabled radio), and a
  direct API call with a real email would create an all-access guest invitation
  or mutate the pending one — outside the allowed changes. Server-side
  rejection is therefore unverified.
- Requirement: SC-A01.
- Severity: **low** (copy/expectation gap), **unknown** for forced all-access.

### SC-A02 — guest can reach members and workspace settings surfaces

- Substitution recorded: the invited account is still `PENDING`, so the guest
  view was verified with uxr.empty@test.local (role guest, one project), as
  agreed.
- Working as expected: the guest sidebar contains only "My requests" and
  "Settings"; `/my-requests` shows the portal; the New request project picker
  lists exactly one project ("Website refresh"); the guest cannot see staff
  names, tasks or projects in the portal.
- Expected: no members or workspace-settings surfaces are reachable for a
  guest.
- Actual, direct URLs:
  - `/dashboard/workspace/<ws>/members` renders the Members page frame with
    "No team members yet / Invite your first team member to get started." There
    are no invite buttons and no staff names, but the page is not gated and its
    empty state is false (7 members existed before the A04 removal).
  - The guest's own "Settings" page (account settings) renders a **Workspace**
    section with General, Roles, Project fields and Labels.
    `.../settings/workspace/general` shows Name/Description inputs, both
    `disabled` and empty ("Enter workspace name"); no workspace data is shown.
    Roles shows "You need admin or owner permissions to manage workspace roles."
    Project fields and Labels render their descriptions with no data.
- Requirement: SC-A02 ("portal only — no projects/tasks/members/settings").
- Severity: **medium** — no data leak observed, but permission is enforced only
  by empty/disabled content, and the members page actively tells a guest there
  are no members.

### SC-A03 — no role filter on the members list

- Steps: opened Members; read all rows; opened task website-refresh-3 in
  Website refresh and the Assignee dropdown.
- Working as expected: each guest row carries the text badge "Guest" (Owner,
  Member, Viewer, Guest are all plain text badges); the assignee combobox lists
  only Unassigned, UO UX Owner, UP UX PM, UV UX Viewer — no guest accounts.
- Expected: role badge and a filter (SC-A03).
- Actual: no filter control, no search box, no role tabs in the members header;
  the list is a flat table of 7 rows. Mentions were not exercised (no mention
  UI was opened).
- Requirement: SC-A03.
- Severity: **medium** — finding guests is manual today and gets worse as the
  member list grows; the safety half of the scenario (not assignable) passes.

## Additional observation (SC-A04)

- Staff request URLs: `/requests/<id>` (the short form listed for the review)
  returned "Not Found" for the owner as well, while
  `/project/<pid>/intake/<id>` opened the same REQ-9 correctly. This looks like
  the short route being guest-only rather than a removal side effect; not
  counted as an A04 failure.

## Hypotheses (not verified)

1. The members page fetches the workspace member list and falls back to its
   "first member" empty state when the response is empty/denied; there is no
   route-level permission gate, so a guest sees a false empty table.
2. The settings layout renders the Workspace nav unconditionally; individual
   pages either disable inputs (General) or gate themselves (Roles), which is
   why the same guest gets three different treatments.
3. Guest "Selected projects only" is enforced client-side in the invite modal;
   whether the invitation endpoint rejects `projectAccess: "all"` for
   `role: "guest"` is unknown because the forced attempt was not sent.

## Data changed

| Item | Change | Why |
|---|---|---|
| Invitation `uxr.invitee@test.local` | created, role `guest`, `project_access = selected`, project Website refresh, status `PENDING` (expires 2026-12-01) | SC-A01 |
| Workspace member `uxr.disposable@test.local` | removed from UX Review Intake (workspace access + project grant) | SC-A04, disposable by design |
| REQ-9 "Legacy enquiry from a former client" | unchanged (`new`), still owned by the removed account, history kept | SC-A04 |

No request was deleted or transitioned. No workspace setting was changed. The
invitee was not accepted or re-invited; the removed guest was not re-added.
