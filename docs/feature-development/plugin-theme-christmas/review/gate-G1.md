# Gate G1: Requirements (re-approval, v3)
Feature: plugin-theme-christmas | Prepared on 2026-12-15 | Spec: v3

> G1 v1 was approved for a theme-with-colors spec. After G2 feedback the model changed to an **effects layer**: Christmas no longer changes colors; it adds decorations on top of the current palette. That changes requirements, so this sheet asks for re-approval of spec v3. The original G1 tick stays as the audit for v1; the re-approval is recorded here and in the spec change history.

**What changed in v3**
- Christmas is an **effect pack**, not a palette. Palette `kaneo`/`modern` and all color tokens stay untouched (BR-01, FR-02, AC-03).
- New preference `effects`: `auto` (default) / `on` / `off`, stored in `localStorage`, independent of `palette`.
- Effects: full-app snow (visible on light and dark), Santa icon in sidebar + header, animated Santa-on-reindeer crossing the logo, thin decorative frame around content, garland swags in the bottom corners, dismissible banner.
- Effects row appears in Preferences → Appearance only when a pack is available.
- Admin enablement model unchanged (auto for users who never chose; `off` remembered).

**Review:** `requirement-spec.md` v3 — BR-01..14, FR-01..14, AC-01..12, decisions D1–D14.

---

## Decision

**Approve spec v3?**  Approve  /  Refuse

(Approving unlocks continuing S2 and moving to S3 planning. Refuse = tell the agent what to change.)

## Record

- [x] **RE-APPROVE G1 (v3)** | by: Hoalt | date: 2026-12-15 | via: chat | quote: "Approve spec v3 (Recommended)"
