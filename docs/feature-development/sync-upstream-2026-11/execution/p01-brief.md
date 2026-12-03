# P1 brief: Artifacts và dossier DB

Feature: sync-upstream-2026-11 | Base: c18d30a87 | Scope: i18n/**, apps/api/drizzle/**, apps/api/src/database/**, apps/web/src/routeTree.gen.ts

## P1 - Artifacts và dossier DB

### Objective

Dựng lại các file sinh và dossier migration trên nền upstream, để mọi lớp sau
commit lên một trạng thái artifact nhất quán.

### Scope

`i18n/**`, `apps/api/drizzle/**`, `apps/api/src/database/**`,
`apps/web/src/routeTree.gen.ts`

### Dependencies

Không.

### Tasks

- [ ] `git checkout upstream/main -- apps/api/drizzle/` → nhận 74–78 của upstream
- [ ] Xoá 4 SQL local cũ (`0074_project_custom_fields`, `0075_repair_project_include_subtasks`,
      `0076_lumpy_squadron_supreme`, `0077_mute_nighthawk`) và 3 snapshot local
- [ ] `git rm apps/api/src/database/session-lock-budget.ts`
      + `tests/api/database/session-lock-budget.test.ts` (để P3)
- [ ] Merge `apps/api/src/database/schema.ts` + `relations.ts` thành union
      (bảng custom field + intake của fork, bảng plugin + tangled của upstream)
- [ ] Merge `apps/api/src/database/index.ts`: giữ cả `pluginStorageTable` và
      `projectCustomFieldValueTable`
- [ ] `pnpm --filter @kaneo/api db:generate` → sinh **một** migration gộp (0079)
- [ ] Làm 0079 idempotent: `CREATE TABLE IF NOT EXISTS`,
      `ADD COLUMN IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, FK bằng
      `DO $$ … EXCEPTION WHEN duplicate_object THEN NULL; END $$;`
- [ ] Giữ bằng tay dòng `ALTER TABLE "project" ADD COLUMN IF NOT EXISTS "include_subtasks" …`
      từ `0075_repair` — `db:generate` không sinh lại
- [ ] i18n: script một lần (không commit) đọc 2 phía từ git stages
      (`:2:` local, `:3:` upstream), deep-merge JSON với upstream thắng khi trùng
      key, ghi lại 21 file conflict; `en-US.json` đã auto-merge nên chỉ cần kiểm
- [ ] Regenerate `apps/web/src/routeTree.gen.ts` (không merge tay)
- [ ] Ghi bước SQL cursor vào 2 chỗ: bản tracked
      `docs/feature-development/sync-upstream-2026-11/runbook-cursor.md`, và chép
      cùng nội dung vào runbook VPS untracked
      (`docs/superpowers/plans/2026-11-30-update-kaneo-vps-existing.md` — file này
      thuộc `baseline_dirty` nên `wf commit` không cho commit nó, đó là lý do có
      bản tracked)

### Expected Files

- `i18n/*.json`, `i18n/schema.json`
- `apps/api/drizzle/*.sql`, `apps/api/drizzle/meta/*`
- `apps/api/src/database/{schema,relations,index}.ts`
- `apps/web/src/routeTree.gen.ts`
- `docs/feature-development/sync-upstream-2026-11/runbook-cursor.md` (tracked; thư mục feature được `wf commit` miễn scope-check)
- `docs/superpowers/plans/2026-11-30-update-kaneo-vps-existing.md` (untracked, sửa nhưng không commit)

### Acceptance Criteria

- AC-04 (i18n key cả hai phía, `pnpm i18n:check` pass)
- AC-08 (migrate trên DB dựng lại từ `main`: `plugin_storage`, `workspace_plugin`,
  `label_deletion`, `tangled_*`, `task.status_revision` đều tồn tại)
- AC-09 (`db:generate` lần hai không sinh file)
- AC-14 (bước cursor nằm trong runbook)
- AC-11 (routeTree không còn marker)

### Test Requirements

- `pnpm i18n:check`
- `pnpm --filter @kaneo/api db:generate` hai lần, lần hai không sinh file
- `pnpm --filter @kaneo/api typecheck` (scoped, không chạy web)
- Dựng DB từ `main` + chạy bước cursor + `db:migrate` → kiểm bảng/cột

### Risk Assessment

Rủi ro cao nhất của cả feature. Migrator gate bằng `when > max(created_at)`
(requirement §4 BR-03), nên sai timestamp thì 5 migration upstream bị bỏ qua
**im lặng**. `db:generate` sạch không chứng minh DB cũ upgrade được.

### Rollback / Migration

Backup trước khi thử trên DB có dữ liệu. Nếu 0079 sai: sửa file 0079 (file của
fork, được phép), không sửa 74–78 của upstream.

---

