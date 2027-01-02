export const Language = { Spanish: "es", English: "en" } as const;
export type Language = (typeof Language)[keyof typeof Language];

export const languages: Language[] = Object.values(Language);

/** Used when nothing tells us what the reader prefers. */
export const defaultLanguage: Language = Language.English;

/** Each language in itself, so readers recognize their own. */
export const languageNames: Record<Language, string> = {
  [Language.Spanish]: "Español",
  [Language.English]: "English",
};

/** Open Graph locale per language. */
export const languageLocales: Record<Language, string> = {
  [Language.Spanish]: "es_ES",
  [Language.English]: "en_US",
};

/** One value per language; a missing language fails `tsc`. */
export type Localized<T> = Record<Language, T>;

/** Builds a value for every language. */
export function localize<T>(build: (language: Language) => T): Localized<T> {
  return Object.fromEntries(
    languages.map((language) => [language, build(language)]),
  ) as Localized<T>;
}

export function isLanguage(value: unknown): value is Language {
  return languages.some((language) => language === value);
}

/** The `$lang` param as a language; the `$lang` route rejects others. */
export function languageOf(param: string): Language {
  return isLanguage(param) ? param : defaultLanguage;
}

type LanguageParam = { lang: Language };

/** Route params updater: the current page's params, in `language`. */
export function withLanguage(
  language: Language,
): <T extends object>(params: T) => T & LanguageParam {
  return (params) => ({ ...params, lang: language });
}

/** "ES Español": code and own name, never a flag. */
export function languageLabel(language: Language): string {
  return `${language.toUpperCase()} ${languageNames[language]}`;
}
