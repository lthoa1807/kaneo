# Final Acceptance Report: plugin-theme-christmas

Prepared on 2026-12-16. Branch `feat/plugin-theme-christmas`, PR #45 (draft).

## Phase summary

| Phase | Status | Commit |
|---|---|---|
| P1 SDK effects contribution and runtime selection | APPROVED | `040928dd5` |
| P2 Preferences effects, data-effects and seasonal banner | APPROVED | `004d95e17` |
| P4 data-effects from the app layout | APPROVED | `d6e190f53` |
| P5 Built-in plugins ship disabled by default | APPROVED | `7595832fc` |
| P3 Christmas effect pack and shipping | APPROVED | `50cf7f429` |

Fix commits after the phase reviews: `a0b38fe5f` (S4 F1/F2), `c9d38c467` (test reads the stylesheet through `?raw`), `070ce70db` (`defaultEnabled` in the two plugin-context picks).

## Overall testing

| Type | Result | Notes |
|---|---|---|
| Integration | Pass | Fork CI `49705084300`: API integration shards 1–4, 66+65+65+65 test files passed |
| Regression | Pass | Same run: web unit tests 483 files / 2635 tests, `lint`, `i18n:check`, `openapi:check`, `typecheck`, `build` |
| End-to-End | Pass (manual) | S4 visual pass on the dev app, `review/s4-visual.md`: light/dark, effects off, reduced motion, admin toggle, banner, dialog layering, palette switch |
| Security | Pass (review) | No new API route: enable/disable reuses `update-workspace-plugin` with its existing permission check. `data-effects` is only written inside the signed-in `_layout`, so auth and public project pages can never match a rule and no workspace data is exposed |

## Acceptance Criteria

| ID | Result | Evidence |
|---|---|---|
| AC-01 | Pass | Effects is a separate control from Palette; changing effects leaves `palette` untouched (P2 tests). S4 confirmed both palettes keep their colors with effects on |
| AC-02 | Pass | Pack contributes snow, sidebar/header Santa, sleigh, both garland swags, content frame and banner metadata (P3 CSS assertions); S4 visual pass in light and dark |
| AC-03 | Pass | Turns off cleanly; no color token changed. S4 checked all four palette × light/dark combinations against the pre-feature screenshots |
| AC-04 | Pass | `prefers-reduced-motion` hides snow and sleigh; banner still renders and dismisses by keyboard. Every decoration is a pseudo-element with `pointer-events: none`, not focusable (P3 tests + S4) |
| AC-05 | Pass | Admin off ⇒ decorations gone and picker hides the pack; admin on ⇒ `auto`/`on` users get effects back, `off` users stay off (P5 resolver tests + S4 toggle) |
| AC-06 | Pass | Bundle failure is isolated by the per-contribution error boundary; no attribute ⇒ no rule matches. S4 exercised off/unavailable states without a crash |
| AC-07 | Pass | `normalizeEffects` maps missing/unknown values to `auto`, and rehydration uses the same function (P2 tests) |
| AC-08 | Pass | `resolveEffect` takes the first loaded pack and `effectAttribute` namespaces ids, so two packs cannot collide (P1 tests, incl. duplicate after sanitize) |
| AC-09 | Pass | Only `_layout` mounts the attribute writer; auth and public project never set `data-effects`. S4 checked both surfaces |
| AC-10 | Pass | Tests cover unknown effect id, enablement filtering, contribution parsing, and "off ⇒ no attribute" |
| AC-11 | Pass | Store defaults to `auto`; a user with no key gets effects when the admin enables; explicit `off` survives reload and admin re-enable (P2 + P5 tests) |
| AC-12 | Pass | Banner checkbox is enabled only with an active pack; without effects it is `aria-disabled` with a visible reason (P2 tests) |

## Documentation

- `apps/docs/core/plugins/reference.mdx` (+28): the `effects` contribution in the web plugin reference.
- `apps/docs/core/plugins/index.mdx` (+4/−1): how a pack is installed and shared.
- `i18n/en-US.json` (+9) plus the other 20 locales, generated keys only.
- No migration: the pack rides on the plugin tables from `0075_plugins.sql`.
- Pack ships with `defaultEnabled: false`, so no instance changes behavior until an admin enables it.

## Git history

All five phases are APPROVED and committed. `git diff 3eccbccd4..HEAD` = 107 files: the pack, the plugin runtime/API glue, tests, i18n, docs, lockfile, feature docs. No files outside the approved scope, no unrelated refactor.

## Outstanding issues and risks

1. `implementation-plan.md:24` still says "three attribute-only slots", but the S4 fix added a fourth hook: a `data-effects-icon="workspace"` span in `workspace-switcher.tsx`. The plan wording lags the code; the owner must update the approved document or accept it as written.
2. Web unit tests leak renders: `src/hooks/use-custom-field-filters.test.tsx` never calls `cleanup()`, so its 250 ms debounce timer (`use-description-matches.ts:14`) fires after jsdom teardown. 2 of the last 4 CI runs failed on 3–5 unhandled `ReferenceError: window is not defined` errors while all 2635 tests passed; a rerun is green. Pre-existing, unrelated to this feature, and it will fail future PRs until that file gets `cleanup()`.
3. Cosmetic, accepted in S4: the white garland light is invisible on the light theme; the workspace name truncates roughly 22 px earlier while effects are on.
4. Sharing is not ready: the package is `private: true` and `@kaneo`-scoped, so publishing needs a rename and a build. Instances whose plugin host predates the `effects` contribution ignore it silently (no crash).

## Recommendation

Ready for acceptance. The two non-blocking items above (plan wording, test cleanup) belong to follow-up work, not to this feature's scope.
