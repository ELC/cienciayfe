import type { Localized } from "../../i18n/index.js";

export const UPLOAD = "https://upload.wikimedia.org/wikipedia/commons/";
export const FILE = "https://commons.wikimedia.org/wiki/File:";

export function commons(file: string): string {
  return `Wikimedia Commons, File:${file}`;
}

type Credit = (license?: string) => string;

/** Image credit via Wikimedia Commons; without a license, public domain. */
export const credits: Localized<Credit> = {
  es: (license = "Dominio público") => `${license}, vía Wikimedia Commons`,
  en: (license = "Public domain") => `${license}, via Wikimedia Commons`,
};
