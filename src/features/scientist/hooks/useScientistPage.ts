import { useLoaderData } from "@tanstack/react-router";

import { useLanguage } from "@i18n";
import { citationUrl, type Reference } from "@reference";

import type { ScientistPageData } from "../route.js";

type CitationUrl = (reference: Reference) => string;

type Citations = {
  /** `citationUrl` with the Quotes this scientist's text words. */
  citeUrl: CitationUrl;
};

type ScientistPage = ScientistPageData & Citations;

/** What the scientist's page shows, in its language. */
export function useScientistPage(): ScientistPage {
  const language = useLanguage();
  const data = useLoaderData({ from: "/$lang/catalog/$slug" });
  const citeUrl: CitationUrl = (reference) =>
    citationUrl(reference, language, data.scientist.quotes);
  return { ...data, citeUrl };
}
