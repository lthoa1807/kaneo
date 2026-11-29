# Visual / UI Findings

Phase 06C — 2026-11-29
Method: design-system review against `references/visual-design-guidelines.md`
using rendered screens and screenshots from Phase 05. Hallmark was not used:
its own rule forbids applying it to an existing design unless the user asks,
and the repo has a design system (coss/Base UI + Tailwind tokens). Fallback
noted in the phase summary. No redesign in this phase.

```yaml
id: F-015
source: Visual
type: UX Issue
severity: Medium
persona: P01
scenario: SC-G09
screen: guest portal at 375px
observation: Request titles truncate to "A…", "Contact f…", "Broken link i…" in the list while the table header wraps to two misaligned rows; row action targets measure 24–32px.
interpretation: On the device P01 actually uses, the list cannot be scanned and rows are hard to tap.
evidence: [02-experience/evidence/guest/sc-g09-mobile/step-01-mobile-list-375.png]
reference: VD-Responsive, VD-Typography, VD-Density; SC 2.5.8
related: [F-007, F-017]
status: validated
```

```yaml
id: F-016
source: Visual
type: Design Improvement
severity: Low
persona: P02
scenario: SC-M07
screen: staff detail, linked tasks section
observation: "Linked tasks" sits flush against the last activity line with no section spacing, and the two linked tasks show no per-task done state (only "0 of 1 tasks done" is implied elsewhere).
interpretation: Progress is present but visually buried; the manager cannot see which task is done.
evidence: [02-experience/evidence/manager/sc-m07-detail/step-01-in-progress-detail.png]
reference: VD-Layout-Spacing, VD-Hierarchy
related: []
status: validated
```

```yaml
id: F-017
source: Visual
type: UX Issue
severity: Low
persona: P01
scenario: SC-G12
screen: project-scoped guest portal
observation: The project-scoped portal keeps the heading "My requests" and drops the project name; scope is visible only in the breadcrumb.
interpretation: Two routes render the same heading, so a guest cannot tell which project the numbers belong to.
evidence: [02-experience/evidence/guest-edge/sc-g12-project-scope/step-01-guest-project-requests.png]
reference: VD-Consistency, VD-Hierarchy; H2
related: [F-010]
status: validated
```

```yaml
id: F-018
source: Visual
type: UX Issue
severity: Low
persona: P01
scenario: SC-G11
screen: guest portal loading
observation: The summary skeleton renders 11 placeholders with geometry that differs from the final summary row, so content shifts when counts arrive.
interpretation: The load state is visible but not sized like its result, causing a small layout jump on a slow connection.
evidence: []   # DOM measurements; no usable screenshot
reference: VD-States; FR-10
related: []
status: validated
```
