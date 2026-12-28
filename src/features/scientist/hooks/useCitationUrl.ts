import { useLoaderData } from "@tanstack/react-router";

import { useLanguage } from "@i18n";
import { citationUrl, type Reference } from "@reference";

type CitationUrl = (reference: Reference) => string;

/** `citationUrl` with the Quotes this scientist's text words. */
export function useCitationUrl(): CitationUrl {
  const language = useLanguage();
  const { quotes } = useLoaderData({ from: "/$lang/catalog/$slug" }).scientist;
  return (reference) => citationUrl(reference, language, quotes);
}
