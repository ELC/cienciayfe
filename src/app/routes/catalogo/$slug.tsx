import { createFileRoute, notFound } from "@tanstack/react-router";

import { ScientistNotFound, ScientistPage } from "@features";
import { type Scientist, scientists } from "@shared";

import { scientistHead } from "../../head.js";

export const Route = createFileRoute("/catalogo/$slug")({
  loader: ({ params }): Scientist => {
    const scientist = scientists.bySlug(params.slug);
    if (scientist === null) {
      throw notFound();
    }
    return scientist;
  },
  head: ({ loaderData }) =>
    loaderData === undefined ? {} : scientistHead(loaderData),
  component: ScientistPage,
  notFoundComponent: ScientistNotFound,
});
