# Gate G3: Implementation plan approval
Feature: project-archive-settings | Prepared on 2026-12-09 | Version: 1

**Review:** `docs/feature-development/project-archive-settings/implementation-plan.md`

**Summary:**
Replay upstream PR `usekaneo/kaneo#2162` (4 commits) instead of hand-writing the archive UI.
Checked on a scratch worktree at `main` (`b97e46b86`): the code applies with 3 mechanical
resolutions — 20 `i18n/*.json` conflicts resolved by keeping our locales, 2 WS adapter conflicts
resolved by adding the message fields to our `ws/project-message-schema.ts`, and the Spanish-only
commit skipped. The replayed archive + websocket unit tests pass (9 files / 57 tests), scoped lint
is clean. One phase (light profile). No DB migration.

**Open points:**
- Recommendation is the full replay (web UI + WS live refresh). If you prefer the issue's
  web-only first pass, P1 drops commits 3-4 and the change is smaller, but other tabs will not
  refresh until reload.
- `es-ES` keeps English wording for the 8 new keys unless translated by hand.

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to the next stage. Refuse = tell the agent what to change.)
