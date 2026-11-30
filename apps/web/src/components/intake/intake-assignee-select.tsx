import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAssignIntakeRequest } from "@/hooks/mutations/intake/use-assign-intake-request";
import useGetProjectMembers from "@/hooks/queries/workspace-users/use-get-project-members";
import { useWorkspacePermission } from "@/hooks/use-workspace-permission";
import { authClient } from "@/lib/auth-client";
import { HttpError } from "@/lib/http-error";

const UNASSIGNED = "unassigned";

type IntakeAssigneeSelectProps = {
  workspaceId: string;
  projectId: string;
  requestId: string;
  assignee: { id: string; name: string } | null | undefined;
};

export function IntakeAssigneeSelect({
  workspaceId,
  projectId,
  requestId,
  assignee,
}: IntakeAssigneeSelectProps) {
  const { t } = useTranslation();
  const { data: session } = authClient.useSession();
  const { role } = useWorkspacePermission();
  const { data: members = [] } = useGetProjectMembers({
    workspaceId,
    projectId,
  });
  const assign = useAssignIntakeRequest();
  const [error, setError] = useState<string | null>(null);

  // Same rule as the API: owner/admin may pick anyone, a member only self.
  const canAssignOthers = (role ?? "")
    .split(",")
    .map((name) => name.trim())
    .some((name) => name === "owner" || name === "admin");
  const userId = session?.user?.id;
  const currentId = assignee?.id ?? null;

  const options: { id: string; name: string }[] = canAssignOthers
    ? [...members]
    : members.filter((member) => member.id === userId);
  // Keep the current name selectable even when the picker is narrowed.
  if (assignee && !options.some((member) => member.id === assignee.id)) {
    options.push(assignee);
  }
  const clearingOthers =
    !canAssignOthers && currentId !== null && currentId !== userId;

  // Base UI also calls this with null when the value is cleared; there is no
  // "empty" option here, so treat it as no change.
  const change = (value: string | null) => {
    if (value === null) return;
    setError(null);
    assign.mutate(
      {
        requestId,
        assigneeId: value === UNASSIGNED ? null : value,
      },
      {
        onError: (mutationError) =>
          setError(
            mutationError instanceof HttpError && mutationError.status === 403
              ? t("intake:staff.assigneeNotAllowed")
              : t("intake:staff.assigneeFailed"),
          ),
      },
    );
  };

  return (
    <div className="flex flex-col gap-1">
      <span className="font-medium text-xs" aria-hidden="true">
        {t("intake:staff.assignedTo")}
      </span>
      <Select
        value={currentId ?? UNASSIGNED}
        onValueChange={change}
        disabled={assign.isPending || !userId}
      >
        <SelectTrigger
          size="sm"
          aria-label={t("intake:staff.assignedTo")}
          className="w-56"
        >
          <SelectValue>
            {assignee?.name ?? t("intake:staff.unassigned")}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={UNASSIGNED} disabled={clearingOthers}>
            {t("intake:staff.unassigned")}
          </SelectItem>
          {options.map((member) => (
            <SelectItem key={member.id} value={member.id}>
              {member.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error ? (
        <p role="alert" className="text-destructive-foreground text-xs">
          {error}
        </p>
      ) : null}
    </div>
  );
}
