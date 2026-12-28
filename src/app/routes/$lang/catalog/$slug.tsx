import { createFileRoute, notFound } from "@tanstack/react-router";

import { ScientistNotFound, ScientistPage } from "@features/scientist";
import { type Scientist, scientists } from "@shared";

import { languageOf, scientistHead } from "../../../head.js";

export const Route = createFileRoute("/$lang/catalog/$slug")({
  loader: ({ params }): Scientist => {
    const language = languageOf(params.lang);
    const scientist = scientists[language].bySlug(params.slug);
    if (scientist === null) {
      throw notFound();
    }
    return scientist;
  },
  head: ({ loaderData, params }) =>
    loaderData === undefined
      ? {}
      : scientistHead(loaderData, languageOf(params.lang)),
  component: ScientistPage,
  notFoundComponent: ScientistNotFound,
});
