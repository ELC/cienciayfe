import { createFileRoute } from "@tanstack/react-router";

import { loadLabels, loadSummaries, loadText } from "@content";
import { CatalogPage } from "@features/catalog";
import { languageOf } from "@i18n";

import { pageHead } from "../../../head.js";

export const Route = createFileRoute("/$lang/catalog/")({
  loader: async ({ params }) => {
    const language = languageOf(params.lang);
    const [text, { seo }, scientists, labels] = await Promise.all([
      loadText("catalog", language),
      loadText("app", language),
      loadSummaries(language),
      loadLabels(language),
    ]);
    return { text, meta: seo.catalog, scientists, fields: labels.fields };
  },
  head: ({ loaderData, params }) =>
    loaderData === undefined
      ? {}
      : pageHead(loaderData.meta, {
          language: languageOf(params.lang),
          path: "catalog/",
        }),
  component: CatalogPage,
});
