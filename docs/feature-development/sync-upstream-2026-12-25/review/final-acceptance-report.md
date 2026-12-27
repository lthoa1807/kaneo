# Final Acceptance Report — sync `upstream/main` → fork (`sync-upstream-2026-12-25`)

Người viết: agent · Ngày: 2026-12-27 · Branch: `sync/upstream-2026-12-25` ·
Base main: `af582e7a8` · Upstream: `f1dd9c3cd` (168 commit / 139 non-merge) ·
HEAD: `891297a972807e79245558b9ef39b43c4c404d79` (= remote) · PR #48 (draft)

## 1. Kết luận ngắn

Sync `upstream/main` (`f1dd9c3cd`) đã vào đủ qua 5 phase P1–P5 (mỗi phase một commit đã
được duyệt). `Fork CI` run **`52048092418`** (workflow_dispatch) và run pull_request
**`52047526336`** trên đúng head `891297a97`: **cả 5 job success** (`Lint, typecheck,
build` + `API integration (1..4)`). Không có migration DB mới; không xoá file vùng fork;
không còn marker conflict.

Còn **việc của người dùng**: cập nhật body PR #48 bằng
`/tmp/opencode/sync-upstream-2026-12-25-pr.md` (body hiện tại vẫn là bản P1 cũ), merge PR
bằng merge commit để AC-01 có parent thứ hai `f1dd9c3cd`, rồi UAT thật sau merge theo BR-09.

## 2. Phase summary

| Phase | Nội dung | Status | Commit |
|---|---|---|---|
| P1 | i18n union + repo config + CI policy | APPROVED | `9764848be` |
| P2 | Packages, plugins, scripts, mobile, docs, site + lockfile | APPROVED | `813e36a40` |
| P3 | API surface + tests + OpenAPI | APPROVED | `af25aefa5` |
| P4 | Web surface | APPROVED | `465dd3ed6` |
| P5 | CI verification + PR body (no source change) | APPROVED | `891297a97` |

## 3. Overall testing

| Type | Result | Notes |
|---|---|---|
| Integration | PASS | `Fork CI` run `52048092418` @ `891297a97`: `API integration (1..4)` đều `success`; gồm `tests/api-integration/intake-tasks.test.ts` + `task-create-subtask.test.ts` (P3 local: 2 files / 15 tests pass). |
| Regression | PASS | `Fork CI` job `Lint, typecheck, build`: `pnpm install --frozen-lockfile`, web unit tests, lint, `i18n:check`, `openapi:check`, `pnpm typecheck` (gồm `apps/mobile`), `pnpm build` đều pass. Local phase checks: P3 API unit 267 files / 2177 tests; P4 scoped web 51 + 31 tests; P2 mobile 244 tests, permissions 25, MCP 64, CLI 19, scripts 12 + 3; S6 re-run: `@kaneo/plugin-sdk` 21 files / 84 tests, `@kaneo/christmas` 4 tests. |
| End-to-End | NOT RUN (deferred) | Không có E2E gate tự động trong round này; BR-09 quy định UAT e2e thật do người dùng chạy **sau merge**. Không có screenshot E2E trong báo cáo này. |
| Security (if applicable) | PASS | OCR delegation review P1–P4: 0 Critical / 0 High / 0 Medium còn mở; P5 không đổi code. Fork CI chạy security/unit checks có sẵn; không thêm secret hoặc quyền mới. |

## 4. Acceptance Criteria

| ID | Kết quả | Bằng chứng |
|---|---|---|
| AC-01 | **chờ bạn merge** (phần trước G4 đạt) | `git log --merges --oneline main..HEAD` rỗng; mỗi phase có commit riêng P1–P5. Sau khi merge phải kiểm merge commit có parent thứ hai `f1dd9c3cd`. |
| AC-02 | **đạt (có 3 deviation có chủ đích)** | 372 path upstream đổi; 369 path có trong `git diff 227bb5a7e..HEAD`. 3 path giữ base fork theo BR-04, ghi ở P1/P2: `.github/workflows/release.yml`, `.github/workflows/helm-chart.yml`, `scripts/security/plugin-publish-workflow.test.mjs` (không nhận maintenance-release behavior của upstream). 9 file conflict + 3 semantic conflict đã resolve và ghi trong `execution/p01.md`–`p04.md`. |
| AC-03 | **đạt** | Không có deletion nào thuộc vùng fork bảo vệ (`intake`, `project-field`, `custom-field`, `instance*`, 5 thư mục component web, `plugins/christmas`, `packages/plugin-sdk`, `.github/workflows/fork-*.yml`, `uat-image.yml`) trong `git diff --diff-filter=D --name-only main...HEAD` (kết quả: `none`). |
| AC-04 | **đạt** | `grep -rnE '<<<<<<<\|>>>>>>>' apps packages tests plugins i18n .github` → rỗng. |
| AC-05 | **đạt (CI + P3)** | `task-create-subtask.test.ts` + `intake-tasks.test.ts` pass local (P3: 2 files / 15 tests); task thường + subtask + intake attach vẫn tạo 1 task liên kết `intakeRequestId`, đúng 1 activity; `attach-intake-task` pass. CI integration shards 1–4 success. |
| AC-06 | **đạt (CI + P4)** | `use-user-websocket-lifecycle.test.tsx` (gồm case `PROJECT_FIELD*` invalidate `projectFieldKeys` + `PROJECT_ACCESS_CHANGED` gọi `refreshParentIndicators`) pass trong web unit của job `check`; P4 local 3 files / 51 tests pass. |
| AC-07 | **đạt (CI + P2)** | `pnpm install --frozen-lockfile` pass trong job `check`; dependency đổi theo merge (`better-auth 1.7.30`, `hono 4.13.26`, …); chỉ khác upstream có chủ đích ở `apps/api/package.json` (`@kaneo/christmas: workspace:*`) và lockfile importer fork. |
| AC-08 | **đạt (CI)** | 4 shard `API integration (1..4)` success với helper reset có retry deadlock trên run `52048092418` @ `891297a97`. |
| AC-09 | **đạt (CI + kiểm tra key)** | `pnpm i18n:check` pass trong job `check`; `ko-KR`/`tr-TR`/`uk-UA` có `serverUrlHint`, `workspacePlugins` (upstream) và `intake`, `workspaceProjectFields` (fork); `vi-VN` còn `intake`, `workspaceProjectFields`. Lưu ý: bản dịch `christmas.*` nằm trong plugin `plugins/christmas/src/web/translations.ts` (không nằm trong `i18n/*.json`); `@kaneo/christmas` test pass. |
| AC-10 | **đạt (CI)** | `pnpm openapi:check` pass trong job `check`; `apps/docs/openapi.json` có trong diff; `apps/web/src/routeTree.gen.ts` không đổi so với `main` (`git diff main..HEAD` rỗng) và không còn marker conflict; route khớp thư mục routes (P4 report). |
| AC-11 | **đạt theo ý nghĩa (lưu ý lệnh literal)** | Sync không thêm migration: `git diff main..HEAD -- apps/api/drizzle` rỗng; `git diff 227bb5a7e..upstream/main -- apps/api/drizzle` rỗng. Fork đã có sẵn 9 file drizzle `0082–0085` trên `main` từ trước đợt sync, nên lệnh literal `git diff 227bb5a7e..HEAD -- apps/api/drizzle` không rỗng; deploy sync này **không cần bước DB**. |
| AC-12 | **đạt (CI)** | `gh run list --workflow=fork-ci.yml --branch sync/upstream-2026-12-25 --limit 1` → run `52048092418` @ `891297a97`: `Lint, typecheck, build` + `API integration (1..4)` đều `success`. Run pull_request `52047526336` cùng head cũng `success`. |
| AC-13 | **đạt (CI)** | `pnpm typecheck` trong job `check` chạy `vp run -r typecheck` gồm `apps/mobile` (typecheck pass). `apps/mobile` không có script `build` riêng nên không có mobile build gate; P2 local mobile unit 244 tests pass. |
| AC-14 | **đạt (S6 + P2)** | S6 chạy lại `pnpm --filter @kaneo/christmas test` → 1 file / 4 tests pass; `pnpm --filter @kaneo/plugin-sdk test` → 21 files / 84 tests pass (P2 cũng đã pass 84). |

## 5. End-to-end evidence

Không chạy E2E trong round này (BR-09: UAT thật sau merge). Không có screenshot E2E để
nhúng.

## 6. Documentation

- Upstream docs/config đã sync trong P1/P2 (`README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`,
  `.env.sample`, `Dockerfile.kaneo`, `apps/docs/**`, `apps/site/**`).
- Không có migration/runbook DB mới; ghi chú deploy: sync này không cần bước DB.
- PR body chuẩn bị ở `/tmp/opencode/sync-upstream-2026-12-25-pr.md`; body PR #48 hiện vẫn
  là bản P1 cũ (chỉ P1 được tick), người dùng cần cập nhật trước khi merge.

## 7. Git history

- Các commit phase: P1 `9764848be` → P2 `813e36a40` → P3 `af25aefa5` → P4 `465dd3ed6` → P5 `891297a97`; docs G1 `8880b8cd2` và G3 `b2d67fe39` trước đó.
- Không có file ngoài scope trong các phase commit; P5 chỉ thêm/sửa docs feature.
- Working tree còn `state.json`/`feature-progress.md` do `wf` cập nhật sau commit P5 và các
  file docs S6 (`final-acceptance-report.md`, `backlog-next-round.md`, `gate-G4.md`) — sẽ
  được commit cùng `wf commit-docs G4`.
- Sau merge cần kiểm tra: merge commit có parent thứ hai `f1dd9c3cd`.

## 8. Outstanding issues and risks

- **PR #48 body chưa cập nhật** — người dùng cần paste body từ
  `/tmp/opencode/sync-upstream-2026-12-25-pr.md`.
- **GitHub Actions fork-level disablement** đã xảy ra trước P5 (dispatch trả 422 dù
  `actions/permissions.enabled=true`); đã bật lại trong Actions UI và CI chạy bình thường.
  Nếu tái diễn, bật lại workflows ở trang Actions của fork.
- **3 path upstream giữ base fork theo BR-04** (release/helm/chart policy + test tương ứng);
  đây là quyết định có chủ đích, không phải thiếu sót.
- **AC-11 literal command** khác với ý nghĩa do fork migrations `0082–0085` có sẵn trên
  `main`; không có migration mới từ sync, deploy không cần bước DB.
- **Low findings còn mở** (không chặn): P02-2 (scripts maintenance-release không dùng bởi
  workflow fork), P02-3 (local ignored `packages/mcp/dist` chưa rebuild), P04-1 (React
  `act(...)` warning trong test rapid-edits upstream).
- **Pre-existing test failure** ở `pnpm --filter @kaneo/cli test`
  (`packages/cli/src/commands/plugin/check.test.ts`, 2 test upstream không expect built-in
  `christmas` của fork; file test không đổi trong sync).
- **UAT thật sau merge** (BR-09) chưa chạy; không có gate docker/images trong `fork-ci.yml`
  (chỉ `check` + 4 integration shard theo BR-04).

## 9. Backlog for next round

`review/backlog-next-round.md` (pending findings, known limitations, risks và developer
suggestions cho round sau).

## 10. Recommendation

**Ready for acceptance** sau khi người dùng xem báo cáo, cập nhật body PR #48, và chấp nhận
các ghi chú ở mục 8 (đặc biệt AC-01 chỉ xác nhận sau merge bằng merge commit có parent thứ
hai `f1dd9c3cd`).
