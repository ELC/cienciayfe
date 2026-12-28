import { createFileRoute, notFound } from "@tanstack/react-router";

import { loadText } from "@content";
import { isLanguage } from "@i18n";

import { AppLayout } from "../../AppLayout.js";
import { languageOf } from "../../head.js";

/** Every page lives under a supported language prefix, inside the shell. */
export const Route = createFileRoute("/$lang")({
  beforeLoad: ({ params }) => {
    if (!isLanguage(params.lang)) {
      throw notFound();
    }
  },
  loader: async ({ params }) => {
    const language = languageOf(params.lang);
    const [navigation, picker] = await Promise.all([
      loadText("navigation", language),
      loadText("language", language),
    ]);
    return { navigation, language: picker };
  },
  component: AppLayout,
});
