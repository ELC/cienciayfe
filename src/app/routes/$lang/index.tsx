import { createFileRoute } from "@tanstack/react-router";

import { loadLabels, loadSummaries, loadText } from "@content";
import { HomePage } from "@features/home";
import { languageOf } from "@i18n";

import { pageHead } from "../../head.js";

export const Route = createFileRoute("/$lang/")({
  loader: async ({ params }) => {
    const language = languageOf(params.lang);
    const [text, summaries, labels] = await Promise.all([
      loadText("home", language),
      loadSummaries(language),
      loadLabels(language),
    ]);
    const featured = summaries.filter(({ editorial }) => editorial.featured);
    return { text, featured, fields: labels.fields };
  },
  head: ({ loaderData, params }) =>
    loaderData === undefined
      ? {}
      : pageHead(loaderData.text.meta, {
          language: languageOf(params.lang),
          path: "",
        }),
  component: HomePage,
});
