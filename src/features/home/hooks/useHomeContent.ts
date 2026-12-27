import { useLocalized } from "@i18n";

import { homeContent, type HomeContent } from "../data/index.js";

/** This feature's words in the current page's language. */
export function useHomeContent(): HomeContent {
  return useLocalized(homeContent);
}
