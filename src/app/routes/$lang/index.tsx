import { createFileRoute } from "@tanstack/react-router";

import { loadLabels, loadSummaries, loadText } from "@content";
import { HomePage } from "@features/home";
import { languageOf } from "@i18n";

import { pageHead } from "../../head.js";

export const Route = createFileRoute("/$lang/")({
  loader: async ({ params }) => {
    const language = languageOf(params.lang);
    const [text, { seo }, summaries, labels] = await Promise.all([
      loadText("home", language),
      loadText("app", language),
      loadSummaries(language),
      loadLabels(language),
    ]);
    const featured = summaries.filter(({ editorial }) => editorial.featured);
    return { text, meta: seo.home, featured, fields: labels.fields };
  },
  head: ({ loaderData, params }) =>
    loaderData === undefined
      ? {}
      : pageHead(loaderData.meta, {
          language: languageOf(params.lang),
          path: "",
        }),
  component: HomePage,
});
