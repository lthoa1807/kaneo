import { useTranslation } from "react-i18next";
import { cn } from "@/lib/cn";
import { formatRelativeTime } from "@/lib/format";
import type { IntakeRequestListItem } from "@/types/intake";
import { IntakeStatusBadge } from "./intake-status-badge";

type IntakeRequestListProps = {
  items: IntakeRequestListItem[];
  /** Hide the project column when the list already belongs to one project. */
  showProject?: boolean;
  emptyLabel?: string;
  onRowClick: (request: IntakeRequestListItem) => void;
};

// Same container-query rule as the guest list: stacked by default, columns
// once the list is 860 px wide, header hidden while stacked.
const COLUMNS = {
  withProject:
    "@min-[860px]:grid-cols-[minmax(0,1.35fr)_7rem_5rem_10.5rem_7rem]",
  withoutProject: "@min-[860px]:grid-cols-[minmax(0,1fr)_5rem_10.5rem_7rem]",
};

export function IntakeRequestList({
  items,
  showProject = true,
  emptyLabel,
  onRowClick,
}: IntakeRequestListProps) {
  const { t } = useTranslation();
  const grid = showProject ? COLUMNS.withProject : COLUMNS.withoutProject;

  if (items.length === 0) {
    return (
      <p className="py-8 text-center text-muted-foreground text-sm">
        {emptyLabel ?? t("intake:list.empty")}
      </p>
    );
  }

  return (
    <div className="@container">
      <div
        className={cn(
          "hidden gap-x-3 border-b px-2 pb-2 text-muted-foreground text-xs @min-[860px]:grid @min-[860px]:items-center",
          grid,
        )}
      >
        <span>{t("intake:list.columns.request")}</span>
        {showProject ? <span>{t("intake:list.columns.project")}</span> : null}
        <span>{t("intake:list.columns.updated")}</span>
        <span>{t("intake:list.columns.status")}</span>
        <span>{t("intake:staff.assignee")}</span>
      </div>
      <ul className="divide-y divide-border">
        {items.map((item) => {
          // The guest who asked, then how far the work is. The queue's search
          // matches this same name through the API.
          const requester =
            item.createdByName ?? item.requesterName ?? item.requesterEmail;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onRowClick(item)}
                className={cn(
                  "touch-hitbox relative flex min-h-11 w-full flex-wrap items-start gap-x-3 gap-y-1 rounded-lg px-2 py-3 text-left transition-colors hover:bg-accent/50 focus-visible:bg-accent/50 focus-visible:outline-none @min-[860px]:grid @min-[860px]:min-h-0 @min-[860px]:items-center",
                  grid,
                )}
              >
                <span className="order-1 min-w-0 basis-full text-sm @min-[860px]:basis-auto @min-[860px]:order-none">
                  <span className="font-mono text-muted-foreground text-xs">
                    {item.displayId}{" "}
                  </span>
                  <span className="font-medium [overflow-wrap:anywhere]">
                    {item.title}
                  </span>
                  {requester ? (
                    <span className="block text-muted-foreground text-xs">
                      {item.taskCount > 0
                        ? t("intake:staff.requestedWithProgress", {
                            name: requester,
                            done: item.completedTaskCount,
                            total: item.taskCount,
                          })
                        : requester}
                    </span>
                  ) : null}
                </span>
                {showProject ? (
                  <span className="order-3 text-muted-foreground text-xs @min-[860px]:order-none">
                    <span className="@min-[860px]:hidden">
                      {t("intake:list.columns.project")}{" "}
                    </span>
                    {item.projectName}
                  </span>
                ) : null}
                <span className="order-4 text-muted-foreground text-xs @min-[860px]:order-none">
                  <span className="@min-[860px]:hidden">
                    {t("intake:list.columns.updated")}{" "}
                  </span>
                  {formatRelativeTime(item.updatedAt)}
                </span>
                <span className="order-2 @min-[860px]:order-none">
                  <IntakeStatusBadge status={item.status} />
                </span>
                <span className="order-5 text-muted-foreground text-xs @min-[860px]:order-none">
                  <span className="@min-[860px]:hidden">
                    {t("intake:staff.assignee")}{" "}
                  </span>
                  {item.assignee?.name ?? t("intake:staff.unassigned")}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
