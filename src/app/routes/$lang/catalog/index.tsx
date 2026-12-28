import { createFileRoute } from "@tanstack/react-router";

import { CatalogPage } from "@features/catalog";

import { dictionaries } from "../../../data/index.js";
import { languageOf, pageHead } from "../../../head.js";

export const Route = createFileRoute("/$lang/catalog/")({
  head: ({ params }) => {
    const language = languageOf(params.lang);
    const meta = dictionaries[language].seo.catalog;
    return pageHead(meta, { language, path: "catalog/" });
  },
  component: CatalogPage,
});
