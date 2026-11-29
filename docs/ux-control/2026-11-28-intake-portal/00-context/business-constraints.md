# Business Constraints — Intake Portal

Phase 01 (Product Discovery) — 2026-11-28

What an improvement must not break. Derived from the intake design spec,
the guest-request-tracking requirement spec, and repo `AGENTS.md`.

## Security and authorization

- The API is the authorization boundary. Any UI change keeps working when the
  server rejects (404 for foreign requests, 409 for illegal transitions).
- A guest must never see another guest's request, staff names/emails, internal
  tasks, or project internals. Intake responses are already access-scoped;
  do not introduce a call to project/task APIs from the guest portal.
- Readers are split by membership kind, not only by permission: a custom staff
  role without intake read still gets workspace nav; a guest gets only the
  portal (`intake-surfaces.ts`).

## Domain rules

- Intake Request and Task stay separate. No status derivation from tasks.
- `confirmed` / `rejected` are terminal; no reopen, no delete, no new action
  on them.
- Rejected requires a note; `needs_revision` requires a note; revision loops
  on the same request, unlimited times.
- Task attach only in `approved` / `in_progress` / `needs_revision`.
- Guest editing stops at `triaged`; later changes go through revision notes.
- Counts come from the server aggregate on the same access/project scope and
  never depend on pagination or the selected group.

## Copy and disclosure

- Actions describe intent, not status: "Need feedback" (not "Request
  changes"), "Confirm delivery".
- Guest-facing actor wording is **You / Team**; never staff names or status
  machine jargon.
- All user-facing strings go through `i18n/en-US.json` `intake.*` keys.
- A guest "awaiting confirmation" means only `delivered`, never `new`/`triaged`.

## Accessibility (WCAG 2.2 AA, required by the spec)

- Filters are real buttons with `aria-pressed`; accessible names include the
  count ("Awaiting your confirmation: 1 request").
- Stepper is an `<ol>`, current step carries `aria-current="step"`, state is
  readable as text, not colour alone.
- Target size ≥ 44px, visible focus, no focus stealing from polling updates,
  only "awaiting your confirmation" may be a polite live region.
- 375 px: summary must not clip labels or counts; stepper goes vertical.
- Respect `prefers-reduced-motion`.

## Technical and product posture

- No new dependency, no new API, no migration for a UX improvement unless the
  improvement is impossible otherwise (then it is a separate decision).
- Self-hosting stays simple: no Redis or managed service requirement; realtime
  capped at the existing 30 s polling and query invalidation.
- Keep pages fast: task-heavy lists do not load more data than they need; one
  aggregate per list, no N+1.
- Repo conventions: one component per file, helpers and types in their own
  modules, tests beside code, small focused diffs.
- Billing/seat exclusion for guests is deferred on purpose; do not "fix" it as
  part of UX work.
- Mobile app and Telegram/chat intake are out of scope for this review.

## Review boundaries

- Scope is the web Intake Portal (guest + staff + guest invitation entry).
- Staff view changes are allowed where they serve the guest loop (e.g. note on
  delivery), but must be justified as one finding each, not a redesign.
