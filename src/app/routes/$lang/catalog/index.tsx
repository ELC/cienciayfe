import { createFileRoute } from "@tanstack/react-router";

import { CatalogPage, catalogRoute } from "@features/catalog";

export const Route = createFileRoute("/$lang/catalog/")({
  ...catalogRoute,
  component: CatalogPage,
});
