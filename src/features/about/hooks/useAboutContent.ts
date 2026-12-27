import { useLocalized } from "@i18n";

import { aboutContent, type AboutContent } from "../data/index.js";

/** This feature's words in the current page's language. */
export function useAboutContent(): AboutContent {
  return useLocalized(aboutContent);
}
