import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon, FileQuestionIcon, LockIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from "@/components/ui/empty";

/**
 * The denied or missing screen for a request. The back action is the only
 * focusable element, so it is first in focus order; a 403 and a 404 get
 * different copy because "not available" would hide a real access problem.
 */
export function RequestUnavailable({
  status,
  workspaceId,
  projectId,
}: {
  status: number;
  workspaceId: string;
  /** Set on the staff screen to return to the queue instead of My requests. */
  projectId?: string;
}) {
  const { t } = useTranslation();
  const forbidden = status === 403;
  const backToQueue = Boolean(projectId);

  return (
    <Empty className="h-full">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          {forbidden ? <LockIcon /> : <FileQuestionIcon />}
        </EmptyMedia>
        <h1 className="font-heading font-semibold text-xl">
          {forbidden
            ? t("intake:errors.noAccessTitle")
            : t("intake:errors.notAvailableTitle")}
        </h1>
        <EmptyDescription>
          {forbidden
            ? t("intake:errors.noAccessDescription")
            : t("intake:errors.notAvailableDescription")}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button
          variant="outline"
          render={
            backToQueue ? (
              <Link
                to="/dashboard/workspace/$workspaceId/project/$projectId/intake"
                params={{ workspaceId, projectId }}
              />
            ) : (
              <Link
                to="/dashboard/workspace/$workspaceId/my-requests"
                params={{ workspaceId }}
              />
            )
          }
        >
          <ArrowLeftIcon />
          {backToQueue
            ? t("intake:staff.title")
            : t("intake:errors.backToMyRequests")}
        </Button>
      </EmptyContent>
    </Empty>
  );
}
