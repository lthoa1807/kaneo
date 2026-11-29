# Persona Definitions — Intake Portal

Phase 02 (Persona Identification) — 2026-11-28
Input: `00-context/product-context.md`, permission matrix in
`packages/permissions/src/capabilities.ts`, intake design spec §4–§5.

Four personas. Split only where goals, permissions or behaviour differ.

---

## P01 — Guest requester (external)

- **Business role:** person outside the team (client, colleague from another
  department) invited into one workspace with role `guest` and access to
  selected projects.
- **Goals:** submit a need with as little friction as possible; know whether it
  has been picked up; understand what is happening without asking anyone;
  confirm or push back when the team says it is done.
- **Permissions:** `intakeRequest: create/read/update` scoped to own requests;
  no tasks, no projects, no members, no workspace settings.
- **Usage frequency:** low and episodic — a few visits per request, often
  returning after an email/Telegram nudge, possibly weeks apart.
- **Processes:** sign in via invitation → (list) → new request → wait →
  read status/activity → confirm delivery or send feedback → repeat until
  confirmed.
- **Expected outcomes:** clear "where is my request"; no internal jargon; one
  obvious next action when it is their turn.
- **Context of use:** mixed devices, often mobile (375 px), low familiarity with
  the product, may hold several requests across projects.
- **Test account:** not provided (repo-only review). Needs a seeded guest with
  requests in `new`, `in_progress`, `delivered`, `confirmed`, `rejected`.

## P02 — Intake manager (staff / PM)

- **Business role:** team member who owns incoming work (member/admin/owner
  with `intakeRequest:manage`).
- **Goals:** see what needs triage now; decide fast; keep the guest informed;
  attach real tasks; close the loop without chasing.
- **Permissions:** manage requests in accessible projects, create/link tasks,
  read internal tasks and projects.
- **Usage frequency:** daily, short sessions, in between other work.
- **Processes:** open workspace or project intake → filter triage → approve or
  reject with note → attach tasks → deliver with a note → handle feedback.
- **Expected outcomes:** nothing waits unnoticed; the guest's next step is
  obvious; delivery never happens without saying what was done.
- **Context of use:** desktop primarily; works across several projects.
- **Test account:** not provided. Needs a staff member with manage rights and
  requests in every status, some with linked tasks.

## P03 — Read-only viewer (staff)

- **Business role:** staff who may see intake but not act (role `viewer`,
  `intakeRequest:read`).
- **Goals:** understand demand coming in; follow a specific request.
- **Permissions:** read-only; no triage, deliver, or task actions.
- **Usage frequency:** occasional.
- **Processes:** open staff intake list → open a request → read.
- **Expected outcomes:** list and detail make it clear they are read-only; no
  dead buttons or silent failures.
- **Test account:** not provided. Needs a viewer account in the same workspace.

## P04 — Workspace admin (guest onboarding)

- **Business role:** admin who invites external requesters and manages access.
- **Goals:** bring a guest in safely (selected projects only), avoid exposing
  internal work, and offboard without losing request history.
- **Permissions:** member/invitation management, all projects.
- **Usage frequency:** rare — on new client/project kickoff.
- **Processes:** invite guest → choose role Guest + selected projects → confirm
  the guest's view is limited → later remove access.
- **Expected outcomes:** the invitation states plainly what a guest will and
  will not see; mistakes are hard to make.
- **Test account:** not provided. Needs an admin account plus one existing
  guest in the members list.

## Notes

- P02 and P03 share the staff surface; differences are action availability and
  the resulting empty/dead states.
- P04 only touches the invitation/members surface; included because guest
  onboarding is part of the portal journey and a wrong invitation setting
  breaks P01's access.
- Guest and staff accounts are described by name only; no passwords are stored
  in this folder.
