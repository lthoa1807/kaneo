import { Link } from "@tanstack/react-router";
import { PaperclipIcon } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetColumns } from "@/hooks/queries/column/use-get-columns";
import { useTransitionIntakeRequest } from "@/hooks/mutations/intake/use-transition-intake-request";
import useGetIntakeRequest from "@/hooks/queries/intake/use-get-intake-request";
import { useWorkspacePermission } from "@/hooks/use-workspace-permission";
import { HttpError } from "@/lib/http-error";
import { toast } from "@/lib/toast";
import { actionsFor, type IntakeAction } from "./intake-actions";
import { IntakeAssigneeSelect } from "./intake-assignee-select";
import type { IntakeStatus } from "./intake-status";
import { IntakeRequestDetail } from "./intake-request-detail";
import { RequestNoteDialog } from "./request-note-dialog";
import { RequestUnavailable } from "./request-unavailable";
import { AttachTaskDialog } from "./attach-task-dialog";

const ATTACH_WINDOW: ReadonlySet<IntakeStatus> = new Set([
  "approved",
  "in_progress",
  "needs_revision",
]);

// Same rule the progress counts use in get-intake-request.ts.
const FINISHED_TASK_STATUSES = new Set(["done", "archived"]);

type StaffRequestDetailProps = {
  workspaceId: string;
  projectId: string;
  requestId: string;
};

export function StaffRequestDetail({
  workspaceId,
  projectId,
  requestId,
}: StaffRequestDetailProps) {
  const { t } = useTranslation();
  const request = useGetIntakeRequest(requestId);
  const transition = useTransitionIntakeRequest();
  const { canUpdateIntake, canManageIntake, canCreateTasks } =
    useWorkspacePermission();
  const columns = useGetColumns(projectId);
  const [pendingAction, setPendingAction] = useState<IntakeAction | null>(null);
  const [attachOpen, setAttachOpen] = useState(false);

  if (request.isLoading) {
    return (
      <div className="flex flex-col gap-3">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-7 w-2/3" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (request.isError || !request.data) {
    const status =
      request.error instanceof HttpError ? request.error.status : null;
    if (status === 403 || status === 404) {
      return (
        <RequestUnavailable
          status={status}
          workspaceId={workspaceId}
          projectId={projectId}
        />
      );
    }
    return (
      <p role="alert" className="text-muted-foreground text-sm">
        {t("intake:errors.loadFailed")}
      </p>
    );
  }

  const data = request.data;
  const linkedTasks = data.linkedTasks ?? [];
  // The snapshot names a human requester when an integration submitted the
  // request; the creator's name covers the portal, where they are the guest.
  const requesterName =
    data.requesterName || data.requesterEmail || data.createdByName;

  const runTransition = (action: IntakeAction, note?: string) => {
    transition.mutate(
      { requestId, to: action.to, note },
      {
        onSuccess: () => setPendingAction(null),
        onError: (error) => {
          toast.error(
            error instanceof HttpError && error.status === 409
              ? t("intake:errors.transitionStale")
              : t("intake:errors.transitionFailed"),
          );
          setPendingAction(null);
          void request.refetch();
        },
      },
    );
  };

  // Delivering again is also the staff reply in the feedback loop, so the
  // note is optional there; rejecting still needs a reason.
  const noteDialog =
    pendingAction?.to === "rejected"
      ? {
          title: t("intake:staff.rejectTitle"),
          description: t("intake:staff.rejectDescription"),
          required: true,
        }
      : {
          title: t("intake:staff.deliverTitle"),
          description: t("intake:staff.deliverDescription"),
          required: false,
        };

  // A viewer holds intake:read only; the API would answer 403 to every
  // transition, so render none.
  const actions = canUpdateIntake()
    ? actionsFor(data.status, "manage").map((action) => (
        <Button
          key={action.to}
          size="sm"
          variant={action.to === "rejected" ? "outline" : "default"}
          disabled={transition.isPending}
          onClick={() => {
            if (action.noteRequired || action.to === "delivered")
              setPendingAction(action);
            else runTransition(action);
          }}
        >
          {t(`intake:detail.action.${action.to}`)}
        </Button>
      ))
    : [];

  if (ATTACH_WINDOW.has(data.status) && canManageIntake() && canCreateTasks()) {
    actions.push(
      <Button
        key="attach"
        size="sm"
        variant="outline"
        onClick={() => setAttachOpen(true)}
      >
        <PaperclipIcon />
        {t("intake:staff.attachTask")}
      </Button>,
    );
  }

  return (
    <>
      <IntakeRequestDetail
        request={data}
        actions={actions}
        showProgress={false}
        requester={
          requesterName ? { id: data.createdById, name: requesterName } : null
        }
      />

      {data.status === "triaged" && canManageIntake() ? (
        <IntakeAssigneeSelect
          workspaceId={workspaceId}
          projectId={projectId}
          requestId={requestId}
          assignee={data.assignee}
        />
      ) : null}

      {linkedTasks.length > 0 ? (
        <section className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-medium text-sm">
              {t("intake:staff.linkedTasks")}
            </h2>
            <span className="text-muted-foreground text-xs tabular-nums">
              {t("intake:detail.tasksProgress", {
                done: data.completedTaskCount,
                total: data.taskCount,
              })}
            </span>
          </div>
          <ul className="space-y-1">
            {linkedTasks.map((task) => {
              // Same key the board shows, e.g. "PE-12"; no slug means the
              // project row is gone, so the bare number is all there is.
              const taskKey = [data.projectSlug, task.number]
                .filter(Boolean)
                .join("-");
              return (
                <li
                  key={task.id}
                  className="flex flex-wrap items-center justify-between gap-2"
                >
                  <Link
                    to="/dashboard/workspace/$workspaceId/project/$projectId/task/$taskId"
                    params={{ workspaceId, projectId, taskId: task.id }}
                    className="text-sm hover:underline"
                  >
                    {taskKey ? `${taskKey} · ` : ""}
                    {task.title}
                  </Link>
                  <Badge
                    variant={
                      FINISHED_TASK_STATUSES.has(task.status)
                        ? "success"
                        : "outline"
                    }
                  >
                    {columns.data?.find((column) => column.slug === task.status)
                      ?.name ?? task.status}
                  </Badge>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {data.status === "delivered" ? (
        <p className="text-muted-foreground text-sm">
          {canUpdateIntake()
            ? t("intake:staff.waitingForGuest")
            : t("intake:staff.waitingForGuestViewer")}
        </p>
      ) : null}

      <RequestNoteDialog
        open={pendingAction !== null}
        onOpenChange={(open) => {
          if (!open) setPendingAction(null);
        }}
        title={noteDialog.title}
        description={noteDialog.description}
        required={noteDialog.required}
        pending={transition.isPending}
        onConfirm={(note) => {
          if (!pendingAction) return;
          runTransition(pendingAction, note || undefined);
        }}
      />

      <AttachTaskDialog
        open={attachOpen}
        onOpenChange={setAttachOpen}
        requestId={requestId}
        projectId={projectId}
        defaultTitle={data.title}
        defaultDescription={data.description ?? ""}
      />
    </>
  );
}
