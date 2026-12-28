import { useLoaderData } from "@tanstack/react-router";

import type { CatalogContent } from "@content";

/** This feature's words in the current page's language. */
export function useCatalogContent(): CatalogContent {
  return useLoaderData({ from: "/$lang/catalog/" }).text;
}
