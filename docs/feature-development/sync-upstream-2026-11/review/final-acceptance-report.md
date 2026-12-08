# Final acceptance report — sync `upstream/main` → fork (`sync/upstream-2026-11`)

Người viết: agent · Ngày: 2026-12-04 · Base: `8d9eea2d4` · Upstream: `654267a92` ·
HEAD: `da518ce561d851c803839359512ae8357aba65fc` (= `origin/sync/upstream-2026-11`)

## 1. Kết luận ngắn

Nội dung upstream (171 commit, 127 non-merge) **đã vào đủ**, 38 file conflict **đã giải**, không
mất tính năng fork nào. `Fork CI` run `47246809293` trên `da518ce56`: **cả 5 job success**. Còn
**2 bước người dùng chạy** trước khi tuyên bố xong: migration cursor trên DB VPS và e2e tay
`/requests`; sau đó `git merge --no-ff upstream/main` để ghi lineage.

## 2. Commit chain (9 phase, đã duyệt từng phase)

| Phase | Nội dung | Commit | Files |
|---|---|---|---|
| P1 | Drizzle dossier (74–78) + `0079_rainy_stone_men.sql` + locale union | `6af06fb7d` | |
| P3 | packages/plugins/examples/catalog/mobile/site/docs/scripts/deploy/charts/.github | `4505b9744` | 521 |
| P2 | API surface | `452135659` | 200 |
| P4 | `apps/web/**` | `bfb9768c4` | 254 |
| P5 | Semantic (create-task, move-project, intake union, routeTree, openapi) | `2ca4ed1ff` | 15 |
| P6 | CI fixes round 1 | `2a900dae5` | 10 |
| P7 | Post-merge harden | `75028b917` | 9 |
| P8 | Integration leftovers | `4532ef2d7` | 2 code |
| P9 | Board payload + project-field websocket | `da518ce56` | 2 code |

Thứ tự thực tế **P1 → P3 → P2 → P4 → …** (P2 phụ thuộc package của P3): deviation đã ghi trong plan,
nội dung tree không đổi.

## 3. Acceptance criteria

| AC | Nội dung | Bằng chứng | Kết quả |
|---|---|---|---|
| AC-01 | `git diff upstream/main HEAD` chỉ còn path fork sở hữu | 707 path; phân loại bằng script: 57 path ngoài pattern = 38 conflict + dossier 0079 (3 file) + fork docs (`guest-requests.mdx`, …) + `apps/web/index.html` (script theme pre-paint của fork) + `apps/api/Dockerfile` (bỏ COPY gantt theo AC-03). Vùng thuần upstream: `plugins`/`examples`/`charts`/`deploy`/`apps/mobile`/`apps/site`/`patches`/lockfile/`pnpm-workspace.yaml` = **0** | **đạt** |
| AC-02 | Không xoá file của `intake`, `project-field`, dashboard, telegram | file còn nguyên; chỉ xoá `session-lock-budget.test.ts` (module upstream đã bỏ) và các file upstream xoá theo kế hoạch | **đạt** |
| AC-03 | gantt rời union, `/gantt` redirect, `taskLayout:"gantt"` migrate | `git grep '"gantt"' apps/web/src/**/project-views.ts` = 0; `migrate-preferences.ts:5,13` map `gantt` → layout plugin; gantt chỉ còn trong docs + package plugin upstream | **đạt** |
| AC-04 | `pnpm i18n:check` pass, key fork có ở en-US + vi-VN | `i18n/en-US.json` + `i18n/vi-VN.json`: `intake` = 2, `workspaceProjectFields` = 1 mỗi file; `i18n:check` nằm trong job `check` = **success** | **đạt (CI)** |
| AC-05 | route intake còn mount | `authenticated-routes.ts` = 3 match `intake` | **đạt** |
| AC-06 | typecheck api local + web trên CI | api `tsc` **không chạy được local** (treo `exit 124`, log 0 byte, RAM 5.2 GB trống, load 0.63 → treo `execve`); web + api typecheck trong job `check` = **success** | **đạt (CI)** |
| AC-07 | `attach-intake-task` integration | shard 1–4 **success** (run `47246809293`) | **đạt (CI)** |
| AC-08 | DB dựng lại từ `main` sau cursor: `db:migrate` exit 0 + 5 bảng + `task.status_revision` | đã kiểm ở P1 trên Postgres 18 local cả 2 chiều | **đạt (P1)** |
| AC-09 | `db:generate` hai lần không sinh file mới | đã kiểm ở P1 (`0079` idempotent, dossier khớp) | **đạt** |
| AC-10 | `openapi:check` pass, `openapi.json` trong diff | 226 path, byte-identical với generator (P5); `apps/docs/openapi.json` nằm trong diff | **đạt** |
| AC-11 | `routeTree.gen.ts` không marker conflict, route khớp | `grep -cE '<<<<<<<|>>>>>>>'` = **0**; 80 `fullPath`, +196 dòng, 39 ref intake | **đạt** |
| AC-12 | 5 job `fork-ci.yml` success | run `47246809293`: `Lint, typecheck, build` + `API integration (1..4)` = **success** | **đạt** |
| AC-13 | 4 file untracked của fork còn | cả 4 path còn trên đĩa (`docs/superpowers/plans/*`, `specs/*`, `skills/kaneo-deploy`) | **đạt** |
| AC-14 | Runbook có bước cursor ngay trước `db:migrate` | `runbook-cursor.md` — bước "một lần" delete `created_at > 1793798733016` (mốc `0073`), rồi verify `cursor = 1793798733016` | **đạt (tài liệu)** |
| AC-15 | Path upstream đổi đều khớp `main:` | 1005 path upstream đổi; 9 path upstream xoá đã xoá theo; phần còn lại khớp `main:` (kiểm theo lớp ở P1–P5) | **đạt** |

## 4. Lỗi merge mà CI bắt được (đã sửa, ghi lại để không tái diễn)

| Vòng | Fail | Root cause |
|---|---|---|
| P6 | plugin schema export, project field scope, guest list access | merge làm rơi export/nhánh fork |
| P7 | 7 `plugin-host`, 5 `workspace-access`, 1 `auth`, 7 `activity` | `workspacePluginTable` thiếu trong barrel; `LookupResource` thiếu case; `includeGuests` bị bỏ; upstream debt `data.type` |
| P8 | `project-intake-flag:56`, `session-lock-budget` | PUT mất `intakeEnabled` (2 chỗ); test của fork cho module upstream đã xoá |
| P9 | `project-intake-flag:73`, `project-field-realtime:82` | board payload mất `intakeEnabled`; `ws/index.ts` mất **toàn bộ** khối project-field |

**Bài học quy trình (đã thành rule trong plan):** fix phải áp **sau** `wf start` — P6 và P8 đều mất
commit vì file fix đã dirty trước `wf start` (`baseline_dirty`). P9 làm đúng thứ tự → commit đủ.

## 5. Việc còn lại (người dùng chạy)

1. **VPS — lùi cursor rồi deploy** (`docs/superpowers/plans/2026-11-30-update-kaneo-vps-existing.md`
   + `runbook-cursor.md`):
   - `select count(*), max(created_at) from drizzle.__drizzle_migrations;` → kỳ vọng `1795991540874`
   - `delete from drizzle.__drizzle_migrations where created_at > 1793798733016;` → cursor
     `1793798733016`
   - deploy image mới (API tự `migrate()` khi start) → 5 bảng `plugin_storage`, `workspace_plugin`,
     `label_deletion`, `tangled_integration_state`, `tangled_task_ownership` + `task.status_revision`
     + `job_lease.last_scheduled_at` phải có
2. **e2e tay `/requests`** theo `docs/feature-development/guest-request-tracking/review/e2e-runbook.md`
   (guest portal + staff intake + Telegram notify).
3. **Lineage:** `git merge --no-ff upstream/main` (bắt buộc `--no-ff`; merge thường sẽ báo
   "Already up to date" vì tree đã trùng).

## 6. Rollback

- Code: từng phase là commit riêng, revert được độc lập; `P8`/`P9` revert an toàn.
- DB: `0079` idempotent; nếu cursor lùi sai thì **stop API container**, sửa cursor, start lại
  (`runbook-cursor.md` §"Nếu quên bước này"). Không rollback image nếu chỉ quên cursor.
- Image: giữ image ID cũ đã ghi ở bước backup.

## 7. Điều **chưa** kiểm

- `tsc`/`lint`/integration **local** — không chạy được trên máy này (treo). Mọi gate nặng do CI trả.
- `apps/web` e2e/smoke/docker-build/storage: fork **không có** các job đó trong `fork-ci.yml` → kiểm
  tay theo bước 5.2.
- Migration trên **DB VPS thật** (bước 5.1) — chưa chạy tại thời điểm viết report này.
