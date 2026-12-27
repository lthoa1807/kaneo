# P1 Review - Artifacts: i18n union + repo config + CI policy

Reviewer subagent could not be started (operation aborted). Checklist done by the
implementation agent as the workflow's fallback; marked clearly.

## Checklist

| Check | Result |
|---|---|
| Scope | Pass: chỉ path P1 đổi (i18n, .github, metadata, patches). |
| Surgical | Pass: không refactor ngoài merge. |
| Simplicity | Pass: union i18n + giữ policy CI; không thêm cấu hình. |
| Assumptions | Pass: `ci.yml` giữ policy fork theo BR-04/user 2026-12-25. |
| Correctness | Pass: `pnpm i18n:check` xanh; không marker conflict; 3 locale giữ key upstream + fork. |
| Verifiability | Pass: AC-04, AC-09, BR-04/EC-11 có grep/check chạy được trong `execution/p01.md` (sửa nhãn AC-11 sai trong report). |
| Out-of-scope | None. |

## Findings

- Low (known, deferred): `patches/better-auth@1.7.30.patch` đổi tên theo upstream nhưng
  `pnpm-workspace.yaml` (scope P2) chưa trỏ sang file mới → `pnpm install` báo thiếu
  patch cho tới P2. Đúng thứ tự phase, ghi trong `execution/p01.md`.
- OCR delegation: `review/p01-ocr.json` (delegated host agent, 2026-12-26; P01-1 resolved by reverting maintenance release policy per BR-04, P01-2/P01-3 deferred to P2).

No Critical/High findings.
