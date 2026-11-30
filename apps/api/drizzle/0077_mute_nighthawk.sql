ALTER TABLE "intake_request" ADD COLUMN "assignee_id" text;--> statement-breakpoint
ALTER TABLE "intake_request" ADD CONSTRAINT "intake_request_assignee_id_user_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE cascade;--> statement-breakpoint
CREATE INDEX "intake_request_assigneeId_idx" ON "intake_request" USING btree ("assignee_id");