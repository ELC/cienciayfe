import { type ChurchHistory, churchHistoryIn } from "@church";
import { type Language, localize, type Localized } from "@i18n";

import { en } from "./en.js";
import { es } from "./es.js";
import { facts } from "./facts.js";

const texts: Localized<typeof es> = { es, en };

/** The church events in every language; only for scripts, never the site. */
export function allChurchHistory(): Localized<ChurchHistory> {
  return localize((language: Language) =>
    churchHistoryIn(facts, texts[language]),
  );
}
