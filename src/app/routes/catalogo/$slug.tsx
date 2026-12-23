import { createFileRoute, notFound } from "@tanstack/react-router";

import { ScientistNotFound, ScientistPage } from "@features";
import { type Scientist, scientists } from "@shared";

export const Route = createFileRoute("/catalogo/$slug")({
  loader: ({ params }): Scientist => {
    const scientist = scientists.bySlug(params.slug);
    if (scientist === null) {
      throw notFound();
    }
    return scientist;
  },
  component: ScientistPage,
  notFoundComponent: ScientistNotFound,
});
