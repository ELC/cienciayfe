import { useParams } from "@tanstack/react-router";

import {
  defaultLanguage,
  isLanguage,
  type Language,
  type Localized,
} from "./language.js";

/** The page's language, from the `$lang` prefix of its URL. */
export function useLanguage(): Language {
  const { lang } = useParams({ strict: false });
  return isLanguage(lang) ? lang : defaultLanguage;
}

/** The value for the page's language. */
export function useLocalized<T>(localized: Localized<T>): T {
  return localized[useLanguage()];
}
