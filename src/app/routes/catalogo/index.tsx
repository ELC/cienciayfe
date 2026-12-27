import { createFileRoute } from "@tanstack/react-router";

import { CatalogPage } from "@features";

import { seoContent } from "../../data/index.js";
import { pageHead } from "../../head.js";

export const Route = createFileRoute("/catalogo/")({
  head: () => pageHead(seoContent.catalog, { path: "catalogo/" }),
  component: CatalogPage,
});
