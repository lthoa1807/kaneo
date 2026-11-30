export const INTAKE_STATUSES = [
  "new",
  "triaged",
  "rejected",
  "approved",
  "in_progress",
  "delivered",
  "needs_revision",
  "confirmed",
] as const;

export type IntakeStatus = (typeof INTAKE_STATUSES)[number];

export function isIntakeStatus(value: string): value is IntakeStatus {
  return (INTAKE_STATUSES as readonly string[]).includes(value);
}

// Badge tone per status; the label defaults to `intake:status.*` and can be
// overridden by callers that show group wording to guests.
export const INTAKE_STATUS_TONES = {
  new: "outline",
  triaged: "outline",
  rejected: "error",
  approved: "success",
  in_progress: "warning",
  delivered: "info",
  needs_revision: "warning",
  confirmed: "success",
} as const satisfies Record<
  IntakeStatus,
  "outline" | "info" | "error" | "success" | "warning"
>;

export function isTerminalStatus(status: IntakeStatus): boolean {
  return status === "rejected" || status === "confirmed";
}
