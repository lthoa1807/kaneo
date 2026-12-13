import { describe, expect, it } from "vite-plus/test";
import { matchesProjectFieldRevision, projectFieldRevision } from "./revision";

describe("project field revision", () => {
  it("uses the workspace id and 0-0 for an empty workspace", () => {
    expect(projectFieldRevision("workspace-1", [])).toBe("workspace-1:0-0");
  });

  it("uses the newest updatedAt in milliseconds and the field count", () => {
    expect(
      projectFieldRevision("workspace-1", [
        { updatedAt: new Date("2026-01-01T00:00:00.100Z") },
        { updatedAt: new Date("2026-01-01T00:00:00.900Z") },
      ]),
    ).toBe("workspace-1:1767225600900-2");
  });

  it("never matches another workspace's revision", () => {
    const first = projectFieldRevision("workspace-1", []);
    expect(matchesProjectFieldRevision(first, "workspace-2:0-0")).toBe(false);
  });

  it("matches the exact revision with or without quotes and a weak prefix", () => {
    const revision = "workspace-1:42-3";
    expect(matchesProjectFieldRevision(revision, revision)).toBe(true);
    expect(matchesProjectFieldRevision(`"${revision}"`, revision)).toBe(true);
    expect(matchesProjectFieldRevision(`W/"${revision}"`, revision)).toBe(true);
  });

  it("rejects missing, malformed and wildcard values", () => {
    const revision = "workspace-1:42-3";
    expect(matchesProjectFieldRevision(undefined, revision)).toBe(false);
    expect(matchesProjectFieldRevision("", revision)).toBe(false);
    expect(matchesProjectFieldRevision("*", revision)).toBe(false);
    expect(matchesProjectFieldRevision("workspace-1:42-2", revision)).toBe(
      false,
    );
  });
});
