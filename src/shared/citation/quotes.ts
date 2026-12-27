import { churchQuotes } from "../church/index.js";
import { localize } from "../i18n/index.js";
import { scientists } from "../scientists/index.js";
import type { TranslatedQuote } from "../types.js";

type QuoteLookup = Map<string, TranslatedQuote>;

/** Every Quote on a page in another language, by its original words. */
export const foreignQuotes = localize((language): QuoteLookup => {
  const scientistQuotes = scientists[language].byBirthYear.flatMap(
    (scientist) => scientist.quotes,
  );
  const quotes = [...scientistQuotes, ...churchQuotes[language]];
  return new Map(quotes.map((quote) => [quote.quote, quote]));
});
