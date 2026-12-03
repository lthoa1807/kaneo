# P4 brief: Web

Feature: sync-upstream-2026-11 | Base: 452135659 | Scope: `apps/web/**`

## Objective

`apps/web` chạy theo upstream: plugin views, backlog, calendar drag-reschedule, gantt thành plugin.

## Tasks

- [ ] `git checkout upstream/main -- apps/web/src`, **trừ** 8 file để dành P5:
      `components/project/views/project-views.ts`,
      `components/project/views/project-scope-toggle.tsx`,
      `components/project/views/project-scope-link.tsx`,
      `components/common/project-layout.tsx`, `components/nav-main.tsx`,
      `hooks/use-user-websocket.ts`, `store/user-preferences.ts`,
      `store/migrate-preferences.ts`
- [ ] `git rm` 6 file upstream xoá:
      `components/gantt/gantt-task-bar.tsx`, `components/gantt/gantt-window.test.tsx`,
      `components/kanban-board/select-reorder-board.ts` (+ `.test.ts`),
      `hooks/use-task-filters.ts`, `store/project.ts`
- [ ] `apps/web/package.json` theo upstream
- [ ] Không regenerate `routeTree.gen.ts` (P1 sở hữu)

## Acceptance Criteria

- AC-15: path upstream sở hữu khớp `upstream/main`, trừ file conflict
- `git grep -l '@/components/gantt' -- apps/web/src` rỗng
- `pnpm install --frozen-lockfile` toàn workspace xanh (mở khoá bởi `apps/web/package.json`)
- `pnpm lint` xanh

## Test Requirements

- `pnpm install --frozen-lockfile` (toàn workspace, lần đầu)
- `pnpm lint`
- `tsc` cho `apps/web`: nếu vượt RAM thì đẩy sang CI `fork-ci.yml` (AC-06 phần web) — phải nói rõ

## Risk Assessment

Lớp nặng nhất. `apps/web` `tsc` trên WSL 9.7 GB đã từng chết (xem `session-learnings.md`):
chạy scoped, theo dõi `free -m`, nếu thrash thì dừng và để CI trả lời.

## Rollback / Migration

Không đụng DB.
