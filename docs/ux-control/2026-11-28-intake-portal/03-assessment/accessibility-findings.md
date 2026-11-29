# Accessibility Findings

Phase 06D — 2026-11-29
Target: WCAG 2.2 AA (`references/wcag-guidelines.md`).
Automated: embedded axe-core 4.12.1 via `agent-browser a11y --json`.
Raw results: `03-assessment/axe/` (guest list, guest list 375px, guest detail
delivered/confirmed, staff list, staff detail, invite-guest dialog).
Manual checks: keyboard, focus order, dialog focus, headings, reflow.
Not tested: screen reader, 200% browser zoom, real touch device.

```yaml
id: F-019
source: Accessibility
type: Bug/Compliance
severity: High
persona: P01, P02
scenario: SC-G07, SC-M07
screen: request detail (guest and staff)
observation: axe rule `scrollable-region-focusable` (serious) on the detail page's `.overflow-y-auto` wrapper; the region scrolls but has no tabindex/focus target.
interpretation: Keyboard-only users cannot scroll the request detail, so they cannot reach the stepper or activity below the fold.
evidence: [03-assessment/axe/axe-staff-detail.json, 03-assessment/axe/axe-guest-detail-confirmed.json]
reference: axe scrollable-region-focusable; WCAG 2.1.1
related: [F-007]
status: validated
```

```yaml
id: F-020
source: Accessibility
type: Bug/Compliance
severity: Medium
persona: P01
scenario: SC-G05, SC-G07
screen: guest detail stepper, confirmed state
observation: In `confirmed` no step carries `aria-current="step"` (all are done) while the chip says "Confirmed" and step 5 says "Completed"; other statuses do set aria-current.
interpretation: Assistive tech cannot announce where the request ended, and sighted users see two names for one state.
evidence: [02-experience/evidence/guest/sc-g05-confirm-delivery/step-02-confirmed-no-actions.png]
reference: WCAG 1.3.1, 2.4.8; BR-12
related: [F-005]
status: validated
```

```yaml
id: F-021
source: Accessibility
type: Bug/Compliance
severity: Medium
persona: P01, P02
scenario: SC-G05, SC-M07
screen: app shell on every audited page
observation: axe rule `region` (moderate, 2 nodes per page): the changelog link ("v2.50.0") and a screen-reader-only toggle label render outside any landmark.
interpretation: Screen-reader users navigating by landmark lose these two controls, including the version/changelog entry point.
evidence: [03-assessment/axe/axe-guest-list.json, 03-assessment/axe/axe-staff-list.json]
reference: axe region; WCAG 1.3.1
related: []
status: validated
```

```yaml
id: F-022
source: Accessibility
type: Bug/Compliance
severity: Medium
persona: P02
scenario: SC-M07
screen: staff request detail, top tabs/status chip
observation: axe `color-contrast` (serious, 1 node) on a tab link in the detail header; the audit also reports `incomplete` on 23 nodes it could not evaluate because the theme uses oklch() colours.
interpretation: One confirmed contrast failure on a primary navigation element, and the colour system prevents automated coverage elsewhere, so contrast needs a manual/visual pass.
evidence: [03-assessment/axe/axe-staff-detail.json]
reference: axe color-contrast; WCAG 1.4.3
related: [F-015]
status: validated
```

## Manual check results

| Check | Result | Note |
|---|---|---|
| Keyboard run of guest filters | Pass | Tab reaches every group; Enter activates; `aria-pressed` flips; focus stays on the group. |
| Keyboard run of detail | Fail | Scroll container not focusable (F-019); page content below the fold unreachable without a mouse. |
| Mobile create sheet (touch + keyboard) | Fail | Same root as F-007: actions below the viewport, no scroll, so no pointer or keyboard path to submit. |
| Dialog focus trap and restore | Pass (spot check) | New request and note dialogs take focus; focus returns to the trigger after close. |
| Focus visible | Pass | Visible focus ring on buttons, inputs, group filters. |
| Headings | Pass (spot check) | One h1 per page; section headings descend without skips. |
| Reflow 375px | Fail | No horizontal scroll, but content clipped (F-015) and the create sheet unusable (F-007). |
| Screen reader | Not tested | No screen reader available in this environment. |
| 200% zoom | Not tested | Not run; manual follow-up recommended after F-019/F-015. |
