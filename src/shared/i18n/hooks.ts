import { useParams } from "@tanstack/react-router";

import { defaultLanguage, isLanguage, type Language } from "./language.js";

/** The page's language, from the `$lang` prefix of its URL. */
export function useLanguage(): Language {
  const { lang } = useParams({ strict: false });
  return isLanguage(lang) ? lang : defaultLanguage;
}
