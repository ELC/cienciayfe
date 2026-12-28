import type { Language } from "@i18n";

import type { Quotes, Reference } from "./types.js";
import { unproxiable } from "./unproxiable.js";

/** `-`, `,` and `&` are text-fragment syntax, so encode them too. */
function encodeFragmentText(text: string): string {
  return encodeURIComponent(text).replaceAll("-", "%2D");
}

function withFragment(url: string, text: string): string {
  return `${url}#:~:text=${encodeFragmentText(text)}`;
}

/** `fr.wikisource.org` is served as `fr-wikisource-org.translate.goog`. */
export function translatedPageUrl(
  url: string,
  from: string,
  to: Language,
): string {
  const page = new URL(url);
  const host = page.hostname.replaceAll("-", "--").replaceAll(".", "-");
  page.hostname = `${host}.translate.goog`;
  page.searchParams.set("_x_tr_sl", from);
  page.searchParams.set("_x_tr_tl", to);
  page.searchParams.set("_x_tr_hl", to);
  return page.toString();
}

export function isTranslatable(url: string): boolean {
  return !unproxiable.some((pattern) => pattern.test(url));
}

/**
 * Highlights the Quote on its source. In another Language, the source opens
 * translated and highlights the Quote's wording there; `quotes` are the
 * wordings listed in that Language's text of the page being read.
 */
export function citationUrl(
  reference: Reference,
  language: Language,
  quotes: Quotes,
): string {
  const quote = quotes.find((one) => one.quote === reference.quote);
  if (quote === undefined || !isTranslatable(reference.url)) {
    return withFragment(reference.url, reference.quote);
  }
  const page = translatedPageUrl(reference.url, quote.from, language);
  return withFragment(page, quote.wording);
}
