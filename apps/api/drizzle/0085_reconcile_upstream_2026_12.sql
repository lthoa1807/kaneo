-- Reconcile snapshot chain after interleaving upstream 0079–0081 with fork 0082–0084.
-- The chain's latest snapshot (0084, fork) predates the upstream schema deltas, so
-- drizzle-kit regenerates them here. On a database that already ran upstream 0079–0081
-- this file must be a no-op: every statement is idempotent.
CREATE TABLE IF NOT EXISTS "detached_github_issue" (
	"task_id" text NOT NULL,
	"repository_id" text NOT NULL,
	"issue_number" text NOT NULL,
	"created_from" text,
	"paused" boolean DEFAULT false NOT NULL,
	CONSTRAINT "detached_github_issue_task_id_repository_id_issue_number_pk" PRIMARY KEY("task_id","repository_id","issue_number")
);
--> statement-breakpoint
DROP INDEX IF EXISTS "workspace_role_workspaceId_idx";--> statement-breakpoint
ALTER TABLE "apikey" ADD COLUMN IF NOT EXISTS "rate_limit_window_start" timestamp;--> statement-breakpoint
ALTER TABLE "label" ADD COLUMN IF NOT EXISTS "workspace_label_id" text;--> statement-breakpoint
ALTER TABLE "task" ADD COLUMN IF NOT EXISTS "completed_before_archive" boolean DEFAULT false NOT NULL;--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "detached_github_issue" ADD CONSTRAINT "detached_github_issue_task_id_task_id_fk" FOREIGN KEY ("task_id") REFERENCES "public"."task"("id") ON DELETE cascade ON UPDATE cascade;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "detached_github_issue_repository_idx" ON "detached_github_issue" USING btree ("repository_id","issue_number");--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "label" ADD CONSTRAINT "label_workspace_label_id_label_id_fk" FOREIGN KEY ("workspace_label_id") REFERENCES "public"."label"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "label_workspace_label_id_idx" ON "label" USING btree ("workspace_label_id","created_at","id") WHERE "label"."workspace_label_id" is not null;--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "workspace_role_workspace_id_role_uidx" ON "workspace_role" USING btree ("workspace_id","role");
