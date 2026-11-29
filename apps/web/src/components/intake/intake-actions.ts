import type { IntakeStatus } from "./intake-status";

export type TransitionTarget = Exclude<IntakeStatus, "new">;

export type IntakeActor = "manage" | "guest";

export type IntakeAction = { to: TransitionTarget; noteRequired: boolean };

type TransitionRule = {
  from: readonly IntakeStatus[];
  actor: IntakeActor;
  noteRequired?: boolean;
};

// Mirrors TRANSITIONS in apps/api/src/intake/controllers/transition-intake-request.ts.
// The API stays the guard; this table only decides which buttons can render.
// Order is the order the buttons appear in, so it sorts per actor naturally.
const TRANSITIONS: Record<TransitionTarget, TransitionRule> = {
  triaged: { from: ["new"], actor: "manage" },
  approved: { from: ["new", "triaged"], actor: "manage" },
  rejected: { from: ["new", "triaged"], actor: "manage", noteRequired: true },
  in_progress: { from: ["approved", "needs_revision"], actor: "manage" },
  delivered: { from: ["in_progress"], actor: "manage" },
  confirmed: { from: ["delivered"], actor: "guest" },
  needs_revision: { from: ["delivered"], actor: "guest", noteRequired: true },
};

export function actionsFor(
  status: IntakeStatus,
  actor: IntakeActor,
): IntakeAction[] {
  return (Object.keys(TRANSITIONS) as TransitionTarget[])
    .filter((to) => {
      const rule = TRANSITIONS[to];
      return rule.actor === actor && rule.from.includes(status);
    })
    .map((to) => ({ to, noteRequired: TRANSITIONS[to].noteRequired === true }));
}
