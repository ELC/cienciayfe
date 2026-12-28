import { createFileRoute } from "@tanstack/react-router";

import { loadLabels, loadSummaries, loadText } from "@content";
import { CatalogPage } from "@features/catalog";
import { languageOf } from "@i18n";

import { pageHead } from "../../../head.js";

export const Route = createFileRoute("/$lang/catalog/")({
  loader: async ({ params }) => {
    const language = languageOf(params.lang);
    const [text, scientists, labels] = await Promise.all([
      loadText("catalog", language),
      loadSummaries(language),
      loadLabels(language),
    ]);
    return { text, scientists, fields: labels.fields };
  },
  head: ({ loaderData, params }) =>
    loaderData === undefined
      ? {}
      : pageHead(loaderData.text.meta, {
          language: languageOf(params.lang),
          path: "catalog/",
        }),
  component: CatalogPage,
});
