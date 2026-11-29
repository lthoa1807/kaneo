import type { IntakeStatus } from "./intake-status";

/**
 * The filter groups, mirrored from the API's `group` values. `finished` is a
 * filter and a count only: it never enters the donut, and a finished row keeps
 * its own status label ("Completed"/"Declined"), never the group's name.
 */
export const INTAKE_GROUPS = [
  { key: "waiting", statuses: ["new", "triaged"] },
  {
    key: "in_progress",
    statuses: ["approved", "in_progress", "needs_revision"],
  },
  { key: "awaiting", statuses: ["delivered"] },
] as const satisfies ReadonlyArray<{
  key: string;
  statuses: readonly IntakeStatus[];
}>;

export type IntakeGroupKey = (typeof INTAKE_GROUPS)[number]["key"];
export type IntakeGroupFilter = IntakeGroupKey | "finished" | "all";

export type IntakeSurface = "guest" | "staff";

const LABEL_KEYS = {
  guest: {
    waiting: "intake:portal.group.waiting",
    in_progress: "intake:portal.group.in_progress",
    awaiting: "intake:portal.group.awaiting",
    finished: "intake:portal.group.finished",
    all: "intake:portal.group.all",
  },
  staff: {
    waiting: "intake:staff.group.triage",
    in_progress: "intake:staff.group.progress",
    awaiting: "intake:staff.group.awaiting",
    finished: "intake:portal.group.finished",
    all: "intake:portal.group.all",
  },
} as const satisfies Record<IntakeSurface, Record<IntakeGroupFilter, string>>;

/** Guest copy says what happens next; staff copy uses the queue's own words. */
export function groupLabelKey(
  surface: IntakeSurface,
  group: IntakeGroupFilter,
) {
  return LABEL_KEYS[surface][group];
}

export function groupForStatus(status: IntakeStatus): IntakeGroupKey | null {
  const group = INTAKE_GROUPS.find((item) =>
    (item.statuses as readonly IntakeStatus[]).includes(status),
  );
  return group?.key ?? null;
}

/** Guest-facing badge label: a status is named after the group a guest cares about. */
export function guestStatusLabelKey(status: IntakeStatus) {
  const group = groupForStatus(status);
  return group ? `intake:portal.group.${group}` : `intake:status.${status}`;
}
