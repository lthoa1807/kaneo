-- Đồng bộ fork với upstream: các bảng/cột riêng của fork (intake portal + custom
-- fields) hợp nhất vào một migration sau 0078 của upstream.
--
-- Vì sao idempotent: drizzle gate bằng `when > max(created_at)` trong
-- drizzle.__drizzle_migrations, không theo số thứ tự. DB đã cài từ fork trước
-- bản sync (đã chạy 0074–0077 cũ) phải lùi cursor rồi chạy lại chuỗi này; xem
-- docs/feature-development/sync-upstream-2026-11/runbook-cursor.md.
CREATE TABLE IF NOT EXISTS "intake_activity" (
	"id" text PRIMARY KEY NOT NULL,
	"intake_request_id" text NOT NULL,
	"type" text NOT NULL,
	"user_id" text,
	"content" text,
	"event_data" jsonb,
	"created_at" timestamp DEFAULT (now() AT TIME ZONE 'utc') NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "intake_request" (
	"id" text PRIMARY KEY NOT NULL,
	"project_id" text NOT NULL,
	"number" integer DEFAULT 1 NOT NULL,
	"title" text NOT NULL,
	"description" text,
	"status" text DEFAULT 'new' NOT NULL,
	"created_by_id" text NOT NULL,
	"assignee_id" text,
	"requester_name" text,
	"requester_email" text,
	"source_type" text DEFAULT 'guest_portal' NOT NULL,
	"source_id" text,
	"external_reference" text,
	"confirmed_at" timestamp,
	"confirmed_via" text,
	"created_at" timestamp DEFAULT (now() AT TIME ZONE 'utc') NOT NULL,
	"updated_at" timestamp DEFAULT (now() AT TIME ZONE 'utc') NOT NULL,
	CONSTRAINT "intake_request_project_number_unique" UNIQUE("project_id","number")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "project_custom_field_value" (
	"id" text PRIMARY KEY NOT NULL,
	"project_id" text NOT NULL,
	"field_id" text NOT NULL,
	"value" text,
	"created_at" timestamp DEFAULT (now() AT TIME ZONE 'utc') NOT NULL,
	"updated_at" timestamp DEFAULT (now() AT TIME ZONE 'utc') NOT NULL,
	CONSTRAINT "project_custom_field_value_project_field_unique" UNIQUE("project_id","field_id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "workspace_custom_field_definition" (
	"id" text PRIMARY KEY NOT NULL,
	"workspace_id" text NOT NULL,
	"name" text NOT NULL,
	"type" text NOT NULL,
	"required" boolean DEFAULT false NOT NULL,
	"default_value" text,
	"options" jsonb,
	"hidden_options" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"formula" jsonb,
	"position" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT (now() AT TIME ZONE 'utc') NOT NULL,
	"updated_at" timestamp DEFAULT (now() AT TIME ZONE 'utc') NOT NULL,
	CONSTRAINT "workspace_custom_field_def_workspace_name_unique" UNIQUE("workspace_id","name")
);
--> statement-breakpoint
ALTER TABLE "project" ADD COLUMN IF NOT EXISTS "intake_enabled" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "project" ADD COLUMN IF NOT EXISTS "last_intake_request_number" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "task" ADD COLUMN IF NOT EXISTS "intake_request_id" text;--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "intake_activity" ADD CONSTRAINT "intake_activity_intake_request_id_intake_request_id_fk" FOREIGN KEY ("intake_request_id") REFERENCES "public"."intake_request"("id") ON DELETE cascade ON UPDATE cascade;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "intake_activity" ADD CONSTRAINT "intake_activity_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE cascade;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "intake_request" ADD CONSTRAINT "intake_request_project_id_project_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."project"("id") ON DELETE cascade ON UPDATE cascade;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "intake_request" ADD CONSTRAINT "intake_request_created_by_id_user_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."user"("id") ON DELETE restrict ON UPDATE cascade;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "intake_request" ADD CONSTRAINT "intake_request_assignee_id_user_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE cascade;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "project_custom_field_value" ADD CONSTRAINT "project_custom_field_value_project_id_project_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."project"("id") ON DELETE cascade ON UPDATE cascade;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "project_custom_field_value" ADD CONSTRAINT "project_custom_field_value_field_id_workspace_custom_field_definition_id_fk" FOREIGN KEY ("field_id") REFERENCES "public"."workspace_custom_field_definition"("id") ON DELETE cascade ON UPDATE cascade;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "workspace_custom_field_definition" ADD CONSTRAINT "workspace_custom_field_definition_workspace_id_workspace_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."workspace"("id") ON DELETE cascade ON UPDATE cascade;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "intake_activity_requestId_idx" ON "intake_activity" USING btree ("intake_request_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "intake_request_createdById_idx" ON "intake_request" USING btree ("created_by_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "intake_request_assigneeId_idx" ON "intake_request" USING btree ("assignee_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "intake_request_projectId_status_idx" ON "intake_request" USING btree ("project_id","status");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "project_custom_field_value_projectId_idx" ON "project_custom_field_value" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "project_custom_field_value_field_project_idx" ON "project_custom_field_value" USING btree ("field_id","project_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "workspace_custom_field_def_workspaceId_idx" ON "workspace_custom_field_definition" USING btree ("workspace_id");--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "task" ADD CONSTRAINT "task_intake_request_id_intake_request_id_fk" FOREIGN KEY ("intake_request_id") REFERENCES "public"."intake_request"("id") ON DELETE set null ON UPDATE cascade;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "task_intakeRequestId_idx" ON "task" USING btree ("intake_request_id");--> statement-breakpoint
-- Bản vá trạng thái từ 0075_repair_project_include_subtasks của fork: `db:generate`
-- không bao giờ sinh lại dòng này (snapshot của upstream đã có cột), nhưng DB đã
-- lỡ migration 0073 cũ thì thiếu cột thật. Giữ bằng tay.
ALTER TABLE "project" ADD COLUMN IF NOT EXISTS "include_subtasks" boolean DEFAULT true NOT NULL;
