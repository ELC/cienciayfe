import type { Language } from "@i18n";
import {
  type Scientist,
  type ScientistFacts,
  scientistIn,
  type ScientistSummary,
  type ScientistText,
} from "@scientist";
import { loadSummaries as loadIndex } from "virtual:scientist-index";

type FactsModule = { facts: ScientistFacts };
type TextModule = Partial<Record<Language, ScientistText>>;

const factsFiles = import.meta.glob<FactsModule>("./*/facts.ts");
const textFiles = import.meta.glob<TextModule>("./*/[a-z][a-z].ts");

/** Each folder with a `facts.ts` is a scientist; its name is the slug. */
const slugs = Object.keys(factsFiles).map((file) => file.split("/")[1]);

/** One scientist in one language, or null if there's no such scientist. */
export async function loadScientist(
  slug: string,
  language: Language,
): Promise<Scientist | null> {
  const loadFacts = factsFiles[`./${slug}/facts.ts`];
  const loadWords = textFiles[`./${slug}/${language}.ts`];
  if (loadFacts === undefined || loadWords === undefined) {
    return null;
  }
  const [{ facts }, texts] = await Promise.all([loadFacts(), loadWords()]);
  const text = texts[language];
  if (text === undefined) {
    throw new Error(`${slug} has no ${language} text`);
  }
  return scientistIn(facts, text, language);
}

/** Every scientist in one language, for the pages that show them all. */
export async function loadScientists(language: Language): Promise<Scientist[]> {
  const all = await Promise.all(
    slugs.map((slug) => loadScientist(slug, language)),
  );
  return all.filter((scientist) => scientist !== null);
}

/** What lists show of every scientist, built from the content at build time. */
export function loadSummaries(language: Language): Promise<ScientistSummary[]> {
  return loadIndex(language);
}
