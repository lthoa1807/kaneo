# Phase Review: P1 - Copy, states and one current step

Independent review run while the phase was `IN_PROGRESS`, in OCR delegation mode
(no LLM endpoint configured): `ocr delegate preview` picked 29 reviewable files and
`ocr delegate rule` emitted the default checklist plus "JSON key spelling" for
`i18n/en-US.json`. The review was applied by the implementing agent against its
own diff, so treat it as a self-review with the checklist, not a third-party audit.

Machine-readable findings: `review/p01-ocr.json` (3 resolved, 3 open).

## Findings

| ID | Severity | Where | Finding | Status |
|---|---|---|---|---|
| P1-F1 | High | `guest-request-detail.tsx` 409 branch | Named `fresh.data?.status`; a failed refetch keeps the previous data, so the alert would repeat the guest's stale status | resolved — fall back to `errors.transitionStale` when the refetch errors; test added |
| P1-F2 | Medium | `intake-request-form-modal.tsx` | Any keystroke cleared `attempted`, hiding the still-missing project error | resolved — `attempted` is sticky, each error shows only while its field is empty |
| P1-F3 | Medium | `staff-request-detail.tsx` | `errors.transitionConflict` gained `{{status}}`; staff toast would read "This request is now ." | resolved — new `errors.transitionStale` |
| P1-F4 | Low | `staff-request-detail.tsx` | Staff 409 is still a generic toast without the current status | open — P3 (UX-12) |
| P1-F5 | Low | `intake-summary.tsx` | AC-15 pixel measure is not testable in jsdom | open — unchanged geometry, browser pass |
| P1-F6 | Low | `guest-portal-page.tsx` | `intake:list.empty` still exists for the `all` load edge and the staff lists | open — P4 |

## Checklist notes

- **Correctness:** stepper now derives `confirmed` from `STATUS_STEP` (one source of truth for "which step is current"); rejected branch untouched. First-visit branch keys off `counts.all === 0`, the same signal `IntakeSummary` uses to hide itself, so the two cannot disagree.
- **Security:** no new sinks; all copy goes through i18next interpolation, which escapes. No permission logic touched (UX-02 is P6).
- **Performance:** no new requests or re-renders; the 409 path reuses the existing detail refetch.
- **Maintainability:** one new optional prop (`IntakeRequestDetail.statusLabel`) instead of a second badge component; group wording still comes from `guestStatusLabelKey`.
- **Test coverage:** 4 new/extended test cases (first visit, empty group, form validation + pending, conflict alert + failed-refetch fallback, `confirmed` stepper, detail badge). Suite: 12 files / 67 tests green.
- **JSON keys:** `firstVisit.title|body`, `form.titleRequired|projectRequired`, `errors.transitionStale` spelled consistently with their neighbours.
