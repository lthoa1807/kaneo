import { type ReactNode, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import type { IntakeRequest } from "@/types/intake";
import useGetIntakeActivity from "@/hooks/queries/intake/use-get-intake-activity";
import { authClient } from "@/lib/auth-client";
import { IntakeActivityList } from "./intake-activity-list";
import { IntakeProgress } from "./intake-progress";
import { IntakeStatusBadge } from "./intake-status-badge";
import { IntakeStepper } from "./intake-stepper";

type IntakeRequestDetailProps = {
  request: IntakeRequest;
  /** Status buttons for whoever is looking at the request. */
  actions?: ReactNode;
  /** Guests get the lifecycle stepper; staff work from the badge instead. */
  showStepper?: boolean;
  /** Guest wording for the badge, e.g. `delivered` → "Awaiting confirmation". */
  statusLabel?: string;
  /** Staff read the count next to the linked tasks instead of a header bar. */
  showProgress?: boolean;
  /**
   * Staff only: who sent the request. Guests are ownership-scoped, so they
   * never see it and the activity keeps its You/Team wording.
   */
  requester?: { id: string; name: string } | null;
};

export function IntakeRequestDetail({
  request,
  actions,
  showStepper,
  statusLabel,
  showProgress = true,
  requester,
}: IntakeRequestDetailProps) {
  const { t } = useTranslation();
  const activity = useGetIntakeActivity(request.id);
  const { data: session } = authClient.useSession();
  const headingRef = useRef<HTMLHeadingElement>(null);

  // A route change swaps the request inside the same layout: move the reading
  // position to the new title instead of leaving focus on the old list.
  useEffect(() => {
    headingRef.current?.focus();
  }, [request.id]);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-muted-foreground text-xs">
            {request.displayId}
          </span>
          <IntakeStatusBadge status={request.status} label={statusLabel} />
          {showProgress && request.taskCount > 0 ? (
            <IntakeProgress
              taskCount={request.taskCount}
              completedTaskCount={request.completedTaskCount}
            />
          ) : null}
        </div>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="font-semibold text-xl leading-tight outline-ring focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {request.title}
        </h1>
        <p className="text-muted-foreground text-sm">{request.projectName}</p>
        {requester ? (
          <p className="flex flex-wrap items-center gap-2 text-sm">
            <span>
              {t("intake:staff.requestedBy", { name: requester.name })}
            </span>
            <Badge variant="outline">{t("intake:staff.guest")}</Badge>
          </p>
        ) : null}
        {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
      </header>

      {showStepper ? <IntakeStepper status={request.status} /> : null}

      <section className="space-y-2">
        <p className="whitespace-pre-wrap text-sm">
          {request.description || t("intake:detail.descriptionEmpty")}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-medium text-sm">{t("intake:detail.activity")}</h2>
        {activity.data ? (
          <IntakeActivityList
            items={activity.data.items}
            currentUserId={session?.user.id}
            requesterId={requester?.id}
          />
        ) : null}
      </section>
    </div>
  );
}
