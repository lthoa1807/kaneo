/**
 * The portal groups, shared by the guest summary and the staff queue.
 * `finished` is the one group the donut leaves out: it only exists as a filter
 * and as a count, so open work and finished work are never mixed.
 */
export const INTAKE_GROUP_VALUES = [
  "all",
  "waiting",
  "in_progress",
  "awaiting",
  "finished",
] as const;

export type IntakeGroup = (typeof INTAKE_GROUP_VALUES)[number];

export function groupStatuses(group: Exclude<IntakeGroup, "all">) {
  switch (group) {
    case "waiting":
      return ["new", "triaged"] as const;
    case "in_progress":
      return ["approved", "in_progress", "needs_revision"] as const;
    case "awaiting":
      return ["delivered"] as const;
    case "finished":
      return ["confirmed", "rejected"] as const;
  }
}
