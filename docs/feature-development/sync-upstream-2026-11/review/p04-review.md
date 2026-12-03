# P4 review — Web (round 1)

Reviewer: agent · Scope: 240 staged files · Base: `452135659`

## Verdict

Ready to commit. Cây `apps/web` giờ chia đúng **2 nhóm, 0 dư** so với upstream: 203 file fork
sở hữu + 7 file P5 giữ lại. `pnpm install --frozen-lockfile` toàn workspace **exit 0** — gap F4
từ P3 đã đóng.

## Acceptance criteria

| AC | Proof | Result |
|---|---|---|
| AC-15 (`apps/web` khớp `upstream/main` trừ file conflict) | `git diff --name-only upstream/main -- apps/web` = 210 = **203 fork-owned + 7 P5**, 0 file khác | **đạt** |
| Module gantt nội bộ không còn | `git grep -l '@/components/gantt' -- apps/web/src` rỗng; `apps/web/src/components/gantt/` đã xoá (0 importer) | **đạt** |
| `pnpm install --frozen-lockfile` toàn workspace | exit 0 (4.2s) | **đạt** — đóng F4 |
| `pnpm lint` | exit 0 — 5563 formatted, 5441 files, 0 warning | **đạt** |
| Web scoped tests | 72 file: **66 pass**, 6 fail — **toàn bộ nằm trong vùng P5** | chấp nhận, P5 sở hữu |

## Phát sinh ngoài plan — 4 file both-touched ngoài `apps/web/src`

`vite.config.ts`, `tsconfig.node.json`, `vitest.config.ts`, `Dockerfile`: plan chỉ checkout
`apps/web/src` + `package.json` nên 4 file này còn bản fork. Diff với upstream cho thấy khác
biệt duy nhất là fork **thiếu** phần plugin support (`pluginRuntime()`, `vite-plugins` trong
`include`/test glob, `COPY packages/plugin-sdk`). Không có phần nào của fork bị mất → đã lấy
upstream. Nếu để nguyên, gantt-as-plugin sẽ không build được ở `apps/web`.

## Xoá thêm ngoài danh sách plan

`apps/web/src/components/gantt/{timeline.ts,timeline.test.ts}` — upstream xoá cả thư mục
(gantt chuyển thành `plugins/gantt`); 0 importer, `timeline.test.ts` chỉ import chính nó.
Danh sách `git rm` trong plan không có 2 file này vì plan chỉ liệt kê 6 file đã biết.

## Chưa chạy (đúng như plan)

- `tsc` `apps/web` (`tsconfig.app.json`): **không chạy local** — WSL 9.7 GB, đã từng đẩy máy
  vào swap. Bằng chứng phải đến từ job `check` của `fork-ci.yml`.
- `pnpm --filter @kaneo/web build`: không chạy, cùng lý do; CI phủ.

## Rủi ro cho P5

6 test đỏ là tín hiệu tốt: chúng chỉ ra chính xác 7 file P5 phải hợp nhất. `fork-ci.yml`
**không có** job e2e/smoke, nên đường guest `/requests` phải kiểm tay theo
`docs/feature-development/guest-request-tracking/review/e2e-runbook.md` và ghi kết quả vào
`execution/p05.md`.
