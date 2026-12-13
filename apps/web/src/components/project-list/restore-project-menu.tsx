import { ArchiveRestoreIcon, MoreHorizontal } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ConfirmDialog } from "@/components/settings/confirm-dialog";
import { Menu, MenuItem, MenuPopup, MenuTrigger } from "@/components/ui/menu";
import useUnarchiveProject from "@/hooks/mutations/project/use-unarchive-project";
import { toast } from "@/lib/toast";

type RestoreProjectMenuProps = {
  projectId: string;
  projectName: string;
};

/**
 * Archived rows in the projects list are also click targets that open the
 * board. The menu and dialog are React portals, so their clicks still bubble
 * to the row unless stopped at the wrapper.
 */
export function RestoreProjectMenu({
  projectId,
  projectName,
}: RestoreProjectMenuProps) {
  const { t } = useTranslation();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { mutateAsync: unarchiveProject, isPending } = useUnarchiveProject();

  const handleRestore = async () => {
    try {
      await unarchiveProject({ id: projectId });
      toast.success(t("settings:projectGeneral.toastRestored"), {
        icon: ArchiveRestoreIcon,
      });
      setConfirmOpen(false);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : t("settings:projectGeneral.toastRestoreError"),
      );
    }
  };

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events -- the archived row opens the board; menu and dialog clicks must not reach it */}
      <span
        className="contents"
        onClick={(event) => event.stopPropagation()}
        onPointerDown={(event) => event.stopPropagation()}
      >
        <Menu>
          <MenuTrigger
            render={
              <button
                type="button"
                aria-label={t("tasks:bulk.moreActions")}
                className="flex size-6 items-center justify-center rounded-md text-muted-foreground outline-hidden hover:bg-muted hover:text-foreground focus-visible:ring-2"
              />
            }
          >
            <MoreHorizontal className="size-4" />
          </MenuTrigger>
          <MenuPopup align="end" sideOffset={4} className="min-w-44 rounded-lg">
            <MenuItem onClick={() => setConfirmOpen(true)}>
              <ArchiveRestoreIcon />
              {t("settings:projectGeneral.restoreProject")}
            </MenuItem>
          </MenuPopup>
        </Menu>
        <ConfirmDialog
          open={confirmOpen}
          onOpenChange={setConfirmOpen}
          title={t("settings:projectGeneral.restoreModalTitle")}
          description={t("settings:projectGeneral.restoreModalDescription", {
            name: projectName,
          })}
          confirmLabel={t("settings:projectGeneral.restoreModalConfirm")}
          pendingLabel={t("settings:projectGeneral.restoring")}
          pending={isPending}
          destructive={false}
          onConfirm={handleRestore}
        />
      </span>
    </>
  );
}
