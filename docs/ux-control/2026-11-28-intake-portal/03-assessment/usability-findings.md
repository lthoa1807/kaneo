# Usability Findings

Phase 06B — 2026-11-29
Heuristics: `references/nielsen-heuristics.md` (H1–H10). Evidence from Phase 05.

```yaml
id: F-007
source: Usability
type: UX Issue
severity: High
persona: P01
scenario: SC-G09
screen: guest portal, New request sheet at 375px
observation: The sheet is 533px tall but its content is 645px; "Send request" (y=829) and "Cancel" (y=873) sit below the 812px viewport, the sheet/body do not scroll, and the wheel does nothing.
interpretation: A guest on a phone can fill the form and then cannot submit or cancel it; only closing the tab escapes.
evidence: [02-experience/evidence/guest/sc-g09-mobile/step-03-mobile-new-request-form.png]
reference: H1, H5, H9; VD-Responsive; WCAG 2.1.1
related: [F-016]
status: validated
```

```yaml
id: F-008
source: Usability
type: UX Issue
severity: Medium
persona: P01
scenario: SC-G05, SC-G06
screen: guest detail after Confirm / Need feedback
observation: After confirming, the detail updates but the list and summary stay stale for ~15–30s; after sending feedback the detail page did not change at all (still "Delivered", note absent, no toast) until a manual reload.
interpretation: Guest mutations do not invalidate the intake queries; only the 30s poll fixes it, so the guest cannot tell whether the action worked.
evidence: [02-experience/evidence/guest/sc-g06-feedback-loop/step-02-needs-revision-step3.png]
reference: H1, H4; BR-13/FR-08
related: [F-005]
status: validated
```

```yaml
id: F-009
source: Usability
type: UX Issue
severity: Medium
persona: P01
scenario: SC-G02
screen: New request dialog; note dialogs
observation: "Send request" is disabled from the moment the dialog opens and no message says why; a whitespace-only title leaves it disabled with no field error.
interpretation: The guest must guess the rule; a disabled primary button with no reason is a dead end, especially for a first-time external user.
evidence: [02-experience/evidence/guest/sc-g02-create-request/step-01-dialog-empty-disabled-submit.png]
reference: H5, H9
related: [F-011]
status: validated
```

```yaml
id: F-010
source: Usability
type: UX Issue
severity: Low
persona: P01
scenario: SC-G02, SC-G04
screen: guest request list, empty group
observation: A newly created request appears seventh of eight rows rather than first; an empty group always says "No requests in this group." with no group name or next step.
interpretation: The newest request is hard to find, and the empty copy is identical for every group, so it gives no orientation.
evidence: [02-experience/evidence/guest/sc-g04-filter-groups/step-02-empty-group-generic-message.png]
reference: H2, H6
related: [F-006]
status: validated
```

```yaml
id: F-011
source: Usability
type: UX Issue
severity: Medium
persona: P01
scenario: SC-G01
screen: guest portal empty state
observation: With no requests the only copy is "No requests yet"; the summary is correctly hidden and "New request" is present, but nothing explains what an intake request is or what happens after sending.
interpretation: A first-time external guest lands on a bare line with no orientation; the persona is product-unfamiliar and arrives from an invitation.
evidence: [02-experience/evidence/guest-edge/sc-g01-empty/step-01-empty-portal.png]
reference: H10, H6
related: [F-010]
status: validated
```

```yaml
id: F-012
source: Usability
type: UX Issue
severity: Low
persona: P02
scenario: SC-M08
screen: staff detail, stale transition
observation: Acting on a stale dialog shows "Someone else just changed this request. Reloading." and refreshes, but the message never names the current status.
interpretation: The manager still has to re-read the page to know what it became; the error does not say what changed.
evidence: [02-experience/evidence/manager/sc-m08-stale/step-01-conflict-reload-message.png]
reference: H9
related: [F-008]
status: validated
```

```yaml
id: F-013
source: Usability
type: UX Issue
severity: Low
persona: P02
scenario: SC-M01
screen: staff detail activity
observation: Approving a request logs "You received this request" twice in the activity trail.
interpretation: Duplicate history makes the trail unreliable as an audit of what happened when.
evidence: []   # text captured; no screenshot of the two rows
reference: H1
related: [F-003]
status: validated
```

```yaml
id: F-014
source: Usability
type: UX Issue
severity: Low
persona: P01
scenario: SC-G10
screen: denied routes
observation: A guest opening a task URL sees a bare "Not Found" page with the normal shell and no explanation or route back; a second guest's request URL silently redirects to their own list.
interpretation: Denying access is correct, but the dead-end page offers no recovery or reason (the silent redirect is acceptable by design).
evidence: [02-experience/evidence/guest/sc-g10-privacy/step-01-task-route-denied.png]
reference: H9
related: [F-004]
status: validated
```
