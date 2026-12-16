import { defineWeb } from "@kaneo/plugin-sdk/web";
import { translations } from "./web/translations.js";
import "./web.css";

// Decoration colours are literals on purpose: the pack never reads or sets
// Kaneo's palette tokens, so every palette and light/dark stays untouched.
export default defineWeb({
  effects: [
    {
      id: "christmas",
      title: "christmas.title",
      description: "christmas.description",
      preview: {
        light: {
          background: "#fff7f0",
          card: "#fef2f2",
          text: "#7f1d1d",
          accent: "#157347",
          primary: "#b91c1c",
        },
        dark: {
          background: "#1c1917",
          card: "#292524",
          text: "#fff7f0",
          accent: "#34d399",
          primary: "#f87171",
        },
      },
      banner: {
        title: "christmas.banner.title",
        body: "christmas.banner.body",
        changeLabel: "christmas.banner.changeLabel",
        dismissLabel: "christmas.banner.dismissLabel",
      },
    },
  ],
  translations,
});
