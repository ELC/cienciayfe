import { defaultLanguage, isLanguage, type Language } from "./language.js";

const storageKey = "language";

/** The language the reader chose, explicitly or implicitly, if any. */
export function savedLanguage(): Language | null {
  try {
    const saved = localStorage.getItem(storageKey);
    return isLanguage(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function saveLanguage(language: Language): void {
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // Storage can be disabled; the reader is just asked again next visit.
  }
}

/** The first supported language the browser prefers, else the default. */
export function browserLanguage(): Language {
  const match = navigator.languages
    .map((tag) => tag.slice(0, 2).toLowerCase())
    .find(isLanguage);
  return match ?? defaultLanguage;
}

/** Where the site root sends readers: their saved choice, else the default. */
export function preferredLanguage(): Language {
  return savedLanguage() ?? defaultLanguage;
}
