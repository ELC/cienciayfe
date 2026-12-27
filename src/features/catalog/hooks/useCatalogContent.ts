import { useLocalized } from "@i18n";

import { catalogContent, type CatalogContent } from "../data/index.js";

/** This feature's words in the current page's language. */
export function useCatalogContent(): CatalogContent {
  return useLocalized(catalogContent);
}
