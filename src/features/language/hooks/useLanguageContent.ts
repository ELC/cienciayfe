import { useLocalized } from "@i18n";

import { languageContent, type LanguageContent } from "../data/index.js";

/** This feature's words in the current page's language. */
export function useLanguageContent(): LanguageContent {
  return useLocalized(languageContent);
}
