import { describe, expect, it } from "vite-plus/test";
import { actionsFor, type IntakeActor } from "./intake-actions";
import { INTAKE_STATUSES, type IntakeStatus } from "./intake-status";

// The rendered buttons must equal the legal transitions of
// transition-intake-request.ts for each status and actor class (AC-38).
const LEGAL: Record<IntakeActor, Record<IntakeStatus, string[]>> = {
  manage: {
    new: ["triaged", "approved", "rejected"],
    triaged: ["approved", "rejected"],
    rejected: [],
    approved: ["in_progress"],
    in_progress: ["delivered"],
    delivered: [],
    needs_revision: ["in_progress"],
    confirmed: [],
  },
  guest: {
    new: [],
    triaged: [],
    rejected: [],
    approved: [],
    in_progress: [],
    delivered: ["confirmed", "needs_revision"],
    needs_revision: [],
    confirmed: [],
  },
};

describe("actionsFor", () => {
  for (const actor of ["manage", "guest"] as const) {
    for (const status of INTAKE_STATUSES) {
      it(`offers ${actor} exactly the legal moves from ${status}`, () => {
        const rendered = actionsFor(status, actor).map((action) => action.to);

        expect(rendered).toEqual(LEGAL[actor][status]);
      });
    }
  }

  it("marks only the moves the API requires a note for", () => {
    for (const status of INTAKE_STATUSES) {
      for (const action of actionsFor(status, "manage")) {
        expect(action.noteRequired).toBe(action.to === "rejected");
      }
    }
    expect(
      actionsFor("delivered", "guest")
        .filter((a) => a.noteRequired)
        .map((a) => a.to),
    ).toEqual(["needs_revision"]);
  });
});
