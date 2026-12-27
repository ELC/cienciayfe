import { useLocalized } from "@i18n";

import { scientistContent, type ScientistContent } from "../data/index.js";

/** This feature's words in the current page's language. */
export function useScientistContent(): ScientistContent {
  return useLocalized(scientistContent);
}
