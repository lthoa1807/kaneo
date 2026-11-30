import { useTranslation } from "react-i18next";
import { formatRelativeTime } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { IntakeRequestListItem } from "@/types/intake";
import { guestStatusLabelKey } from "./intake-groups";
import { IntakeStatusBadge } from "./intake-status-badge";

type GuestRequestListProps = {
  items: IntakeRequestListItem[];
  /** Hide the project column when the list already belongs to one project. */
  showProject?: boolean;
  emptyLabel?: string;
  onRowClick: (request: IntakeRequestListItem) => void;
};

// The list sits inside a shell that can be narrower than the viewport, so it
// measures itself: stacked by default, columns once the list is 860 px wide.
const COLUMNS = {
  withProject:
    "@min-[860px]:grid-cols-[4.5rem_minmax(0,1fr)_7rem_10.5rem_9rem]",
  withoutProject: "@min-[860px]:grid-cols-[4.5rem_minmax(0,1fr)_10.5rem_9rem]",
};

export function GuestRequestList({
  items,
  showProject = true,
  emptyLabel,
  onRowClick,
}: GuestRequestListProps) {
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
        <span>{t("intake:list.columns.id")}</span>
        <span>{t("intake:list.columns.request")}</span>
        {showProject ? <span>{t("intake:list.columns.project")}</span> : null}
        <span>{t("intake:list.columns.status")}</span>
        <span>{t("intake:list.columns.received")}</span>
      </div>
      <ul className="divide-y divide-border">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onRowClick(item)}
              className={cn(
                "touch-hitbox relative flex min-h-11 w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-lg px-2 py-3 text-left transition-colors hover:bg-accent/50 focus-visible:bg-accent/50 focus-visible:outline-none @min-[860px]:grid @min-[860px]:min-h-0 @min-[860px]:items-center",
                grid,
              )}
            >
              <span className="order-3 font-mono text-muted-foreground text-xs @min-[860px]:order-none">
                {item.displayId}
              </span>
              <span className="order-1 min-w-0 basis-full font-medium text-sm [overflow-wrap:anywhere] @min-[860px]:basis-auto @min-[860px]:order-none">
                {item.title}
              </span>
              {showProject ? (
                <span className="order-4 text-muted-foreground text-xs @min-[860px]:order-none">
                  <span className="@min-[860px]:hidden">
                    {t("intake:list.columns.project")}{" "}
                  </span>
                  {item.projectName}
                </span>
              ) : null}
              <span className="order-2 @min-[860px]:order-none">
                <IntakeStatusBadge
                  status={item.status}
                  label={t(guestStatusLabelKey(item.status))}
                />
              </span>
              <span className="order-5 text-muted-foreground text-xs @min-[860px]:order-none">
                <span className="@min-[860px]:hidden">
                  {t("intake:list.columns.received")}{" "}
                </span>
                {formatRelativeTime(item.createdAt)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
