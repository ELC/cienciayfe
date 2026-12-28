import { createFileRoute } from "@tanstack/react-router";

import {
  loadChurchHistory,
  loadLabels,
  loadScientists,
  loadText,
} from "@content";
import { ChronologyPage } from "@features/chronology";
import { languageOf } from "@i18n";

import { pageHead } from "../../head.js";

export const Route = createFileRoute("/$lang/chronology")({
  loader: async ({ params }) => {
    const language = languageOf(params.lang);
    const [text, { seo }, scientists, church, labels] = await Promise.all([
      loadText("chronology", language),
      loadText("app", language),
      loadScientists(language),
      loadChurchHistory(language),
      loadLabels(language),
    ]);
    return { text, meta: seo.chronology, scientists, church, labels };
  },
  head: ({ loaderData, params }) =>
    loaderData === undefined
      ? {}
      : pageHead(loaderData.meta, {
          language: languageOf(params.lang),
          path: "chronology/",
        }),
  component: ChronologyPage,
});
