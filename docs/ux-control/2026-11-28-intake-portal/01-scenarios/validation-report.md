# Scenario Validation Report

Phase 04 (Scenario Validation) — 2026-11-28
Checked against: persona coverage, functional coverage, business coverage,
negative cases, edge cases, permission coverage, state transitions, expected
outcomes, execution safety.
Validator: Orchestrator (single agent; no independent reviewer was dispatched —
deviation noted). Inputs: `01-scenarios/test-scenarios.md`,
`00-context/product-context.md`, `00-context/persona-definitions.md`.

## Checklist

| # | Item | Result | Evidence / gap |
|---|---|---|---|
| 1 | Persona coverage | Pass | P01 11 scenarios, P02 9, P03 3, P04 4. Every persona has at least one happy path and one negative case. |
| 2 | Functional coverage | Pass | FR-01/02/03 → G03/G04; FR-04/05 → exercised through G04 and M06; FR-06/07 → G07/G06; FR-08 → G05/G11; FR-09 → G01; FR-10 → G11; FR-11 → G09; FR-12 → G06 (now checks `task_linked` hidden); FR-13 → G08; FR-14 (none). |
| 3 | Business coverage | Pass | BR-01/BR-02 → G10/G12; BR-03/04/05/06 → G03; BR-07 → G04; BR-08 → G01; BR-09 → G03/G08; BR-10/11/12 → G07/G06; BR-13/14 → G05/G11; closed-terminal behavior → M02/A04. |
| 4 | Negative cases | Pass | Empty submit G02; missing note G06/M02; foreign request G10; forbidden action M03/V02; stale transition M08; missing permission V03; guest invite with `all` A01. |
| 5 | Edge cases | Pass | Empty scope G01; empty group G04; empty queue M09; >100 list G08; 375 px G09; slow network G11; removed guest A04; project scope G12. |
| 6 | Permission coverage | Pass | Guest G10; viewer V01–V03; manager M01–M09; admin A01–A04. Read-only dead-action risk covered by V01. |
| 7 | State transitions | Pass | new→triaged→approved M01 (triaged step added in validation); approved→in_progress→delivered M04; delivered→confirmed G05; delivered→needs_revision→in_progress→delivered G06/M05; terminal rejected G07/M02. |
| 8 | Expected outcomes | Pass | Every scenario states an observable result; no scenario ends in "looks fine". |
| 9 | Execution safety | Gap | Test environment, seeded accounts and a seeding method are still missing. Scenarios mutate state (confirm/reject are terminal), so Phase 05 must use a disposable seeded workspace and never production data. Blocked until the instance and accounts are provided. |

## Gaps found and fixed during validation

- BR-02 project scope had no guest scenario → added SC-G12.
- FR-12 required `task_linked` to stay internal → added to SC-G06 expected.
- `new → triaged` transition was skipped → added to SC-M01.
- Scenario order (G11/G12) corrected.

## Open gap (blocks Phase 05)

- No running URL, no test accounts. Need: local `pnpm dev` instance (or a
  staging URL), seeded workspace with guest / pm / viewer / admin accounts, and
  permission to seed 101+ requests. Confirm at the gate.

## Verdict

Scenarios are ready to run **after** the environment gap is closed.
