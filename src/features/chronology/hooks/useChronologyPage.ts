import { useLoaderData } from "@tanstack/react-router";
import { useMemo } from "react";

import type { ChurchEvent } from "@church";
import type { ChronologyContent, Labels } from "@content";
import { useLanguage } from "@i18n";
import { citationUrl, type Reference } from "@reference";

import { type Person, peopleOf } from "../data/index.js";

type CitationUrl = (reference: Reference) => string;

type ChronologyPage = {
  text: ChronologyContent;
  labels: Labels;
  /** Every scientist as the timeline draws them. */
  people: Person[];
  events: ChurchEvent[];
  /** `citationUrl` with the Quotes the church events' text words. */
  citeUrl: CitationUrl;
};

/** What the chronology shows, in the page's language. */
export function useChronologyPage(): ChronologyPage {
  const language = useLanguage();
  const data = useLoaderData({ from: "/$lang/chronology" });
  const { scientists, church } = data;
  const people = useMemo(() => peopleOf(scientists), [scientists]);
  const citeUrl: CitationUrl = (reference) =>
    citationUrl(reference, language, church.quotes);
  const { text, labels } = data;
  return { text, labels, people, events: church.events, citeUrl };
}
