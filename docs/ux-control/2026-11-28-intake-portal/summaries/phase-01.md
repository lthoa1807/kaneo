# Phase 01 — Product Discovery

- Phase: 01 — Product Discovery
- Status: Completed
- Scope: Intake Portal (guest portal, staff intake, guest invitation), web app
- Input artifacts: `docs/superpowers/specs/2026-11-24-intake-portal-design.md`
  (§1–§5, §8–§10), `docs/feature-development/guest-request-tracking/requirement-spec.md`,
  `packages/permissions/src/capabilities.ts`, intake routes and
  `apps/web/src/components/intake/*`, `i18n/en-US.json`
- Output artifacts: `00-context/product-context.md`,
  `00-context/business-constraints.md`
- Completed: surfaces, actors, permission matrix, state machine, constraints
- Key findings: none yet (discovery only)
- Evidence: n/a
- Unresolved questions:
  - Requested paths `docs/specs/intake-portal.md` and `src/features/intake` do
    not exist; used the real intake feature paths (see README).
  - No running instance or test accounts were supplied. Phase 05 needs a local
    instance with seeded guest/staff data; confirm before Phase 04 gate.
  - Guests reach the portal at two routes (`my-requests`, project `requests`);
    whether the project page is reachable in the guest sidebar is unverified.
- Skipped/Deviations: browser navigation survey skipped — no running URL.
- Gate: None (Phase 02 gate follows)
- Next phase: 02 — Persona; read `00-context/product-context.md`
