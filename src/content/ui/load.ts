import type { Language } from "@i18n";

import type { AboutContent } from "./about/index.js";
import type { AppDictionary } from "./app/index.js";
import type { CatalogContent } from "./catalog/index.js";
import type { ChronologyContent } from "./chronology/index.js";
import type { HomeContent } from "./home/index.js";
import type { LanguageContent } from "./language/index.js";
import type { NavigationContent } from "./navigation/index.js";
import type { ScientistContent } from "./scientist/index.js";

/** Each `ui/<name>/` folder's words, by folder. */
export type UiText = {
  app: AppDictionary;
  about: AboutContent;
  catalog: CatalogContent;
  chronology: ChronologyContent;
  home: HomeContent;
  language: LanguageContent;
  navigation: NavigationContent;
  scientist: ScientistContent;
};

type TextModule = Partial<Record<Language, unknown>>;

const files = import.meta.glob<TextModule>("./*/[a-z][a-z].ts");

/** One folder's words in one language, loaded on its own. */
export async function loadText<Name extends keyof UiText>(
  name: Name,
  language: Language,
): Promise<UiText[Name]> {
  const module = await files[`./${name}/${language}.ts`]?.();
  const text = module?.[language];
  if (text === undefined) {
    throw new Error(`No ${language} text for ${name}`);
  }
  return text as UiText[Name];
}
