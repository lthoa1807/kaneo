import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ALL_PROJECTS = "all";

type StaffQueueToolbarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  /** Omitted on the project-scoped queue, where the route fixes the project. */
  projects?: ReadonlyArray<{ id: string; name: string }>;
  projectId?: string;
  onProjectChange?: (projectId: string | undefined) => void;
};

export function StaffQueueToolbar({
  search,
  onSearchChange,
  projects,
  projectId,
  onProjectChange,
}: StaffQueueToolbarProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <div className="relative flex-1 items-center">
        <Search className="-translate-y-1/2 pointer-events-none absolute top-1/2 left-2.5 z-10 size-3.5 text-muted-foreground" />
        <Input
          type="search"
          value={search}
          maxLength={200}
          aria-label={t("intake:staff.search")}
          placeholder={t("intake:staff.searchPlaceholder")}
          onChange={(event) => onSearchChange(event.target.value)}
          className="[&_[data-slot=input]]:h-8 [&_[data-slot=input]]:pl-8"
        />
      </div>

      {projects && onProjectChange ? (
        <Select
          value={projectId ?? ALL_PROJECTS}
          onValueChange={(next) =>
            onProjectChange(
              next === ALL_PROJECTS || next === null ? undefined : next,
            )
          }
        >
          <SelectTrigger
            size="sm"
            aria-label={t("intake:staff.projectFilter")}
            className="sm:w-52"
          >
            <SelectValue>
              {projectId
                ? (projects.find((project) => project.id === projectId)?.name ??
                  t("intake:staff.allProjects"))
                : t("intake:staff.allProjects")}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_PROJECTS}>
              {t("intake:staff.allProjects")}
            </SelectItem>
            {projects.map((project) => (
              <SelectItem key={project.id} value={project.id}>
                {project.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : null}
    </div>
  );
}
