import { type Language, localize, type Localized } from "@i18n";
import {
  type Scientist,
  type ScientistFacts,
  scientistIn,
  ScientistListSchema,
  type ScientistSummary,
  type ScientistText,
  summaryOf,
} from "@scientist";

type FactsModule = { facts: ScientistFacts };
type TextModule = Partial<Record<Language, ScientistText>>;

const factsFiles = import.meta.glob<FactsModule>("./*/facts.ts", {
  eager: true,
});
const textFiles = import.meta.glob<TextModule>("./*/[a-z][a-z].ts", {
  eager: true,
});

/**
 * Every scientist in one language, checked together (unique slugs, mentions
 * of existing scientists). Loads everything at once: only for the build and
 * scripts, never the site, which loads `load.ts`.
 */
export function allScientists(language: Language): Scientist[] {
  const scientists = Object.entries(factsFiles).map(([file, { facts }]) => {
    const words = textFiles[file.replace(/facts\.ts$/, `${language}.ts`)];
    const text = words?.[language];
    if (text === undefined) {
      throw new Error(`${facts.slug} has no ${language} text`);
    }
    return scientistIn(facts, text, language);
  });
  return ScientistListSchema.parse(scientists);
}

/** The scientist index: what lists show, per language. */
export function scientistSummaries(): Localized<ScientistSummary[]> {
  return localize((language) => allScientists(language).map(summaryOf));
}
