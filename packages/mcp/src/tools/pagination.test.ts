import { describe, expect, it } from "vite-plus/test";
import { withTaskPagination } from "./pagination.js";

describe("withTaskPagination", () => {
  it("surfaces continuation before the task list when more pages remain", () => {
    const result = withTaskPagination({
      pagination: { page: 2, totalPages: 5, total: 120 },
      data: [{ id: "task-1" }],
    });

    expect(result).toEqual({
      totalPages: 5,
      hasMorePages: true,
      nextPage: 3,
      pagination: { page: 2, totalPages: 5, total: 120 },
      data: [{ id: "task-1" }],
    });
    expect(Object.keys(result as object)).toEqual([
      "totalPages",
      "hasMorePages",
      "nextPage",
      "pagination",
      "data",
    ]);
  });

  it("reports no next page on the last page", () => {
    expect(
      withTaskPagination({
        pagination: { page: 5, totalPages: 5 },
        data: [],
      }),
    ).toEqual({
      totalPages: 5,
      hasMorePages: false,
      nextPage: null,
      pagination: { page: 5, totalPages: 5 },
      data: [],
    });
  });

  it("returns payloads without valid pagination unchanged", () => {
    const arrayPayload = [{ id: "task-1" }];
    expect(withTaskPagination(arrayPayload)).toBe(arrayPayload);

    for (const payload of [
      { data: [] },
      { pagination: null, data: [] },
      { pagination: { page: 0, totalPages: 2 }, data: [] },
      { pagination: { page: 1, totalPages: 0 }, data: [] },
      { pagination: { page: "1", totalPages: 2 }, data: [] },
    ]) {
      expect(withTaskPagination(payload)).toEqual(payload);
    }
  });
});
