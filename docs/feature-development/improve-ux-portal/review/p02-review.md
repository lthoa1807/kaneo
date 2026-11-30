# Phase Review: P2 - Mobile and keyboard reachability

Self-review against the delegated OCR checklist while the phase was `IN_PROGRESS`.
`ocr delegate preview` listed the six reviewable source files (the two new test files
were added to the rule run by hand); `ocr delegate rule` emitted the default checklist
plus the TS/TSX group for `components/ui/dialog.tsx`.
Machine-readable findings: `review/p02-ocr.json` (6 resolved, 3 open).

Round 2 added the ponytail review (`ponytail-review` skill) over the same diff,
which found two High issues the first pass missed; both were fixed before the
gate.

## Findings

| ID | Severity | Where | Finding | Status |
|---|---|---|---|---|
| P2-F1 | Medium | `intake-request-list.tsx` | Labelled `updatedAt` as "Received" in the stacked staff row | resolved — label dropped; prototype's "Updated" key moves to P4 |
| P2-F2 | Medium | `ui/dialog.tsx` | `max-h-full` measures the auto grid row, not the viewport | resolved — `calc(100dvh - 2rem)`, mobile sheet `- 3rem` |
| P2-F3 | Medium | `intake-request-form-modal.tsx` | Default initial focus could land on the close button or the panel | resolved — `initialFocus` on the first field, test added |
| P2-F4 | Low | `intake-request-detail.tsx` | Focus effect is only assertable as `document.activeElement` | open — browser pass |
| P2-F5 | Low | detail routes | `overflow-y-auto` wrapper inside the shell scroller may still trip axe | open — P7 shell a11y |
| P2-F6 | Low | new list tests | Tailwind class assertions are brittle | open — accepted, browser pass is the visual proof |
| P2-F7 | High | `guest-request-list.tsx:62`, `intake-request-list.tsx:37` | `touch-hitbox` without `relative` anchors the 44 px hit area to a distant ancestor | resolved — both rows now `relative` |
| P2-F8 | High | `intake-request-form-modal.tsx:86` | The `<form>` was a plain block, so the panel could not shrink and the footer was drawn below the popup's capped height | resolved — `flex min-h-0 flex-col overflow-hidden`, class assertions added |
| P2-F9 | High | `guest-request-list.tsx:69` | At 320 px the ID shared the title's flex line, squeezing the title to 43 px | resolved — title `basis-full` below 860 px; browser re-measured (see `p02-browser.md`) |

## Checklist notes

- **Correctness:** the dialog change is viewport-based, so a 320×568 sheet cannot place the footer off-screen; the lists stay stacked until their own container is 860 px, not the window, so the same component works inside the sidebar shell and the guest mini-layout.
- **Security:** no data, permission or query change; no new sinks (all copy is i18n interpolation).
- **Performance:** container queries and class-only changes; no added request, listener or re-render. `initialFocus` is a ref, not state.
- **Maintainability:** one shared `DialogPopup` fix instead of per-dialog heights; the guest/staff lists keep one row component each; the h1 focus lives in the shared detail, so guest and staff get the same behaviour.
- **Test coverage:** 73 tests (5 new) cover the stacked markup, the dialog footer/height and both focus paths. What jsdom cannot cover (container-query rendering, scroll, axe) is listed as open.
