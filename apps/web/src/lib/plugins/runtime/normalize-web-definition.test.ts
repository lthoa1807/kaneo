import { defineWeb } from "@kaneo/plugin-sdk/web";
import { describe, expect, it } from "vite-plus/test";
import { normalizeWebDefinition } from "./normalize-web-definition";

const View = () => null;

describe("normalizeWebDefinition", () => {
  it("defaults a project view to the board scope without extras", () => {
    const [view] =
      normalizeWebDefinition(
        defineWeb({
          projectViews: [{ id: "chart", title: "Chart", component: View }],
        }),
      ).projectViews ?? [];

    expect(view).toMatchObject({
      id: "chart",
      scope: "board",
      display: undefined,
      countsTask: undefined,
    });
  });

  it("keeps a schedule scope, display controls and a count rule", () => {
    const countsTask = () => true;
    const [view] =
      normalizeWebDefinition(
        defineWeb({
          projectViews: [
            {
              id: "timeline",
              title: "Timeline",
              scope: "schedule",
              display: View,
              countsTask,
              component: View,
            },
          ],
        }),
      ).projectViews ?? [];

    expect(view).toMatchObject({
      scope: "schedule",
      display: View,
      countsTask,
    });
  });

  it("drops values that do not fit the contract", () => {
    const [view] =
      normalizeWebDefinition({
        kind: "kaneo-web",
        apiVersion: 1,
        projectViews: [
          {
            id: "odd",
            title: "Odd",
            scope: "backlog",
            display: "nope",
            countsTask: 3,
            component: View,
          },
        ],
      } as never).projectViews ?? [];

    expect(view).toMatchObject({
      scope: "board",
      display: undefined,
      countsTask: undefined,
    });
  });

  it("sanitizes effect ids and keeps a well-formed preview and banner", () => {
    const [effect] =
      normalizeWebDefinition(
        defineWeb({
          effects: [
            {
              id: "Christmas Pack!",
              title: "Christmas",
              description: "Snow",
              preview: {
                light: {
                  background: "#fff",
                  card: "#fff",
                  text: "#222",
                  accent: "#eee",
                  primary: "#c33",
                },
                dark: {
                  background: "#111",
                  card: "#181818",
                  text: "#fafafa",
                  accent: "#222",
                  primary: "#ef5350",
                },
              },
              banner: {
                title: "Merry Christmas",
                body: "Enjoy the snow.",
                changeLabel: "Change effects",
                dismissLabel: "Dismiss",
              },
            },
          ],
        }),
      ).effects ?? [];

    expect(effect).toMatchObject({
      id: "christmas-pack",
      title: "Christmas",
      description: "Snow",
      banner: { title: "Merry Christmas" },
    });
  });

  it("drops effect packs without both previews or a usable id", () => {
    const preview = {
      background: "#fff",
      card: "#fff",
      text: "#222",
      accent: "#eee",
      primary: "#c33",
    };
    const normalized = normalizeWebDefinition({
      kind: "kaneo-web",
      apiVersion: 1,
      effects: [
        { id: "no-preview", title: "No preview" },
        { id: "half-preview", title: "Half", preview: { light: preview } },
        {
          id: "!!",
          title: "Only symbols",
          preview: { light: preview, dark: preview },
        },
        {
          id: "ok",
          title: "Ok",
          preview: { light: preview, dark: preview },
          banner: { title: "Missing body" },
        },
        {
          id: "ok",
          title: "Duplicate",
          preview: { light: preview, dark: preview },
        },
      ],
    } as never);

    expect(normalized.effects?.map((effect) => effect.title)).toEqual(["Ok"]);
    expect(normalized.effects?.[0]?.banner).toBeUndefined();
    expect(normalized.effects).toHaveLength(1);
  });

  it("treats a non-list effects value as empty", () => {
    const normalized = normalizeWebDefinition({
      kind: "kaneo-web",
      apiVersion: 1,
      effects: "christmas",
    } as never);

    expect(normalized.effects).toEqual([]);
  });
});
