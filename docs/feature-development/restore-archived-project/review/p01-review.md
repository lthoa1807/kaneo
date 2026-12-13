# P1 code review

Round: 1 | Phase: P1 - Restore from archived rows | Reviewer: agent (OCR delegation mode)

`ocr delegate preview` + `ocr delegate rule` ran on the six phase files; no LLM
endpoint is configured, so the emitted rule set (system `**/*.{ts,tsx}` group) was
applied by the agent and the result is in `review/p01-ocr.json`.

Checklist also covered: correctness, security, performance, maintainability, code
duplication, architecture compliance, test coverage, requirement compliance.

## Findings

| # | Severity | File / line | Finding | Status |
|---|---|---|---|---|
| 1 | Low | `restore-project-menu.tsx:27` | try/toast/catch mirrors `ProjectDangerZone.handleRestore`; a shared helper was considered | Accepted (2 call sites) |
| 2 | Low | `restore-project-menu.tsx:56` | Accessible name reuses `tasks:bulk.moreActions` instead of a projects key | Accepted (no new i18n keys in scope; generic string already reused in `task-more-menu.tsx`) |
| 3 | Low | `restore-project-menu.tsx:45` | Non-interactive `span` stops portalled menu/dialog clicks, needs an eslint-disable | Accepted (row itself navigates; covered by the propagation test) |

Critical: 0 · High: 0 · Medium: 0 · Low: 3 (all accepted, none blocking)

## Notes checked and cleared

- Authorization: the menu is gated by `canUpdateProjects()` / `canEdit` (`project:update`); the API re-checks it.
- XSS: the project name only flows through i18n interpolation into React text.
- Async: failures show the server message (409 key conflict) and leave the dialog open; success closes it and invalidates the projects query through the existing hook.
- No `any`, no nested ternary, no `var`, no inner component, no render side effects.
- Tests cover confirm-before-restore, error path, and click propagation into the row.
