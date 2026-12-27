import { useLocalized } from "@i18n";

import { chronologyContent, type ChronologyContent } from "../data/index.js";

/** This feature's words in the current page's language. */
export function useChronologyContent(): ChronologyContent {
  return useLocalized(chronologyContent);
}
