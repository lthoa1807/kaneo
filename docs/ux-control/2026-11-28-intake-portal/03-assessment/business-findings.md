# Business Lifecycle Findings

Phase 06A — 2026-11-29
Inputs: `00-context/product-context.md`, business constraints, experience
reports, intake design spec §4–§5, §8. Observation-vs-spec, not taste.

```yaml
id: F-001
source: Business
type: Business Gap
severity: High
persona: P03
scenario: SC-V01
screen: /dashboard/workspace/:id/intake, /project/:id/intake, request detail
observation: A viewer (staff, intakeRequest:read) sees "No requests yet" and total 0 while 114 requests exist; no Intake entry in the sidebar; a valid request URL renders "Not Found".
interpretation: The list scopes every non-manager to own requests (intake-actor.ts), so the read-only role can never see demand. The spec grants viewer intake read explicitly.
evidence: [02-experience/evidence/viewer/sc-v01-readonly/step-01-staff-intake-list.png]
reference: spec §4 permission matrix; BR-01 is guest-only
related: [F-002]
status: validated
```

```yaml
id: F-002
source: Business
type: Business Gap
severity: Medium
persona: P02
scenario: SC-M07
screen: /project/:id/intake/:requestId
observation: Staff detail shows title, status, description, progress, activity and linked tasks, but no requester at all — not even role-level.
interpretation: The manager cannot tell who asked, so triage and delivery decisions rely on memory or the request text.
evidence: [02-experience/evidence/manager/sc-m07-detail/step-01-in-progress-detail.png]
reference: spec §8 "full activity trail"; permission matrix (guest name is already visible internally via members)
related: [F-003]
status: validated
```

```yaml
id: F-003
source: Business
type: Bug/Compliance
severity: Medium
persona: P02
scenario: SC-M05
screen: staff request detail activity
observation: The guest's revision note appears in the staff timeline as "Team sent feedback", the same copy the guest sees for staff notes.
interpretation: Actor wording is reused across audiences; a manager can misread who requested the change.
evidence: []   # text captured live; no screenshot of the activity row
reference: FR-12 (You/Team wording is guest-facing); manager report
related: [F-002]
status: validated
```

```yaml
id: F-004
source: Business
type: Business Gap
severity: Medium
persona: P01
scenario: SC-A02
screen: /dashboard/workspace/:id/members, workspace settings
observation: A guest can open /members ("No team members yet") and the workspace settings section (General blank/disabled, Roles gated, Project fields, Labels) by URL.
interpretation: Authorization holds — no names or data leak — but the spec says the guest surface is the portal only; exposed empty/gated surfaces make the product look broken and hint at internals.
evidence: [02-experience/evidence/admin/sc-a02-guest-limits/step-02-guest-workspace-settings.png, 02-experience/evidence/admin/sc-a02-guest-limits/step-04-guest-members-direct-url.png]
reference: spec §8 "No workspace settings, no member management"
related: [F-019]
status: validated
```

```yaml
id: F-005
source: Business
type: UX Issue
severity: Low
persona: P01
scenario: SC-G07
screen: guest request detail
observation: In `confirmed`, the status chip reads "Confirmed" while the stepper's final step reads "Completed", and no step is marked current.
interpretation: Two vocabularies for one terminal state; the guest cannot tell whether "Completed" is reached.
evidence: [02-experience/evidence/guest/sc-g05-confirm-delivery/step-02-confirmed-no-actions.png]
reference: BR-10/BR-12
related: [F-016]
status: validated
```

```yaml
id: F-006
source: Business
type: UX Issue
severity: Medium
persona: P02
scenario: SC-M09
screen: /intake status groups
observation: When no request is new/triaged, the "Needs review" group disappears entirely; a filter with no matches says "No requests yet".
interpretation: Empty stages vanish, so a manager cannot tell "nothing to review" from "the stage is not tracked", and the empty copy claims the whole workspace is empty.
evidence: [02-experience/evidence/manager/sc-m09-empty-queue/step-02-empty-filter-new.png]
reference: FR-01 intent (stage visibility)
related: [F-009]
status: validated
```
