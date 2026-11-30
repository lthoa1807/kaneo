import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import useGetIntakeRequests from "@/hooks/queries/intake/use-get-intake-requests";
import useGetProjects from "@/hooks/queries/project/use-get-projects";
import { useWorkspacePermission } from "@/hooks/use-workspace-permission";
import { cn } from "@/lib/cn";
import { groupLabelKey, type IntakeGroupFilter } from "./intake-groups";
import { IntakeRequestList } from "./intake-request-list";
import { IntakeSummary } from "./intake-summary";
import { StaffQueueToolbar } from "./staff-queue-toolbar";

const PAGE_LIMIT = 20;

export function StaffIntakePage({
  workspaceId,
  projectId,
}: {
  workspaceId: string;
  /** Omitted on the workspace-wide list, which spans every readable project. */
  projectId?: string;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { canUpdateIntake, isCheckingPermissions } = useWorkspacePermission();
  const [group, setGroup] = useState<IntakeGroupFilter>("all");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [projectFilter, setProjectFilter] = useState<string | undefined>();
  const [page, setPage] = useState(1);

  // One request per pause in typing, not one per keystroke.
  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(search.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Staff hold project:read, unlike the guest picker, so the filter lists
  // every project the actor can open. The project-scoped queue needs none.
  const projects = useGetProjects({ workspaceId, enabled: !projectId });

  const requests = useGetIntakeRequests({
    workspaceId,
    projectId: projectId ?? projectFilter,
    group,
    q: query || undefined,
    page,
    limit: PAGE_LIMIT,
  });

  const items = requests.data?.items ?? [];
  const counts = requests.data?.counts;
  const totalPages = requests.data?.totalPages ?? 0;
  const currentPage = requests.data?.page ?? page;

  const selectGroup = (next: IntakeGroupFilter) => {
    setGroup(next);
    setPage(1);
  };

  const emptyLabel = query
    ? t("intake:staff.noMatch")
    : group === "all"
      ? t("intake:list.empty")
      : t("intake:portal.emptyGroup", {
          group: t(groupLabelKey("staff", group)),
        });

  return (
    <div className="mx-auto flex w-full max-w-[68rem] flex-col gap-5 px-4 py-6 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-semibold text-2xl tracking-tight">
          {t("intake:staff.title")}
        </h1>
      </header>

      {/* A viewer holds intakeRequest:read only; the API answers 403 to every
          write, so say the queue is read-only instead of hiding it. Capabilities
          start as "nothing allowed", so wait for the check before claiming it. */}
      {isCheckingPermissions || canUpdateIntake() ? null : (
        <p className="text-muted-foreground text-sm">
          {t("intake:staff.readOnly")}
        </p>
      )}

      {requests.isLoading ? (
        <div className="flex flex-col gap-4">
          <IntakeSummary
            selected={group}
            onSelect={selectGroup}
            surface="staff"
          />
          <div className="flex flex-col gap-2">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-11 w-full" />
            ))}
          </div>
        </div>
      ) : requests.isError ? (
        <div className="flex flex-col items-start gap-2">
          <p className="text-destructive-foreground text-sm">
            {t("intake:list.loadError")}
          </p>
          <Button
            size="sm"
            variant="outline"
            onClick={() => void requests.refetch()}
          >
            {t("intake:list.retry")}
          </Button>
        </div>
      ) : (
        <>
          {counts ? (
            <IntakeSummary
              counts={counts}
              selected={group}
              onSelect={selectGroup}
              surface="staff"
            />
          ) : null}

          {counts && counts.all === 0 ? (
            <p className="py-8 text-center text-muted-foreground text-sm">
              {t("intake:list.empty")}
            </p>
          ) : (
            <>
              <StaffQueueToolbar
                search={search}
                onSearchChange={setSearch}
                projects={projectId ? undefined : projects.data}
                projectId={projectFilter}
                onProjectChange={(next) => {
                  setProjectFilter(next);
                  setPage(1);
                }}
              />

              <div
                className={cn(
                  "transition-opacity",
                  requests.isPlaceholderData && "opacity-60",
                )}
              >
                <IntakeRequestList
                  items={items}
                  showProject={!projectId}
                  emptyLabel={emptyLabel}
                  onRowClick={(request) => {
                    const target = request.projectId ?? projectId;
                    if (!target) return;
                    void navigate({
                      to: "/dashboard/workspace/$workspaceId/project/$projectId/intake/$requestId",
                      params: {
                        workspaceId,
                        projectId: target,
                        requestId: request.id,
                      },
                    });
                  }}
                />
              </div>

              {totalPages > 1 ? (
                <div className="flex items-center justify-between gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={currentPage <= 1}
                    onClick={() => setPage(currentPage - 1)}
                  >
                    {t("intake:staff.previous")}
                  </Button>
                  <span className="text-muted-foreground text-xs tabular-nums">
                    {t("intake:staff.pageOf", {
                      page: currentPage,
                      total: totalPages,
                    })}
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={currentPage >= totalPages}
                    onClick={() => setPage(currentPage + 1)}
                  >
                    {t("intake:staff.next")}
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </>
      )}
    </div>
  );
}
