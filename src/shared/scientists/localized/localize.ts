import { type Language, localize, type Localized } from "../../i18n/index.js";
import type { Detail, Gallery, LifeEvent, Scientist } from "../types.js";
import type { ScientistFacts, ScientistText } from "./types.js";

type Lookup = <T>(value: T | undefined, what: string) => T;

function lookupFor(facts: ScientistFacts, language: Language): Lookup {
  return (value, what) => {
    if (value === undefined) {
      throw new Error(`${facts.slug} has no ${language} text for ${what}`);
    }
    return value;
  };
}

function lifeOf(
  facts: ScientistFacts,
  text: ScientistText,
  need: Lookup,
): LifeEvent[] {
  return facts.life.map((event) => ({
    year: event.year,
    kind: event.kind,
    ...need(text.life[event.id], `life event "${event.id}"`),
    reference: event.reference,
  }));
}

function galleryOf(
  facts: ScientistFacts,
  text: ScientistText,
  need: Lookup,
): Gallery {
  return Object.fromEntries(
    Object.entries(facts.gallery).map(([key, images]) => [
      key,
      images.map(({ src, source }, index) => ({
        src,
        ...need(text.gallery[key]?.[index], `image ${index} of "${key}"`),
        source,
      })),
    ]),
  );
}

function detailOf(
  facts: ScientistFacts,
  text: ScientistText,
  need: Lookup,
): Detail {
  const { contributions, faith, controversies } = facts.detail;
  return {
    biography: text.detail.biography,
    contributions: contributions.map(({ reference }, index) => ({
      text: need(text.detail.contributions[index], `contribution ${index}`),
      reference,
    })),
    faith: faith.map(({ reference }, index) => ({
      text: need(text.detail.faith[index], `faith claim ${index}`),
      reference,
    })),
    controversies: controversies.map(({ references }, index) => ({
      ...need(text.detail.controversies[index], `controversy ${index}`),
      references,
    })),
  };
}

function scientistIn(
  facts: ScientistFacts,
  text: ScientistText,
  language: Language,
): Scientist {
  const need = lookupFor(facts, language);
  const { died, portrait, ...identity } = facts.personal;
  const { portraitAlt, ...words } = text.personal;
  const death = died === undefined ? {} : { died };
  return {
    slug: facts.slug,
    personal: {
      ...identity,
      ...death,
      ...words,
      portrait: { ...portrait, alt: portraitAlt },
    },
    editorial: facts.editorial,
    life: lifeOf(facts, text, need),
    gallery: galleryOf(facts, text, need),
    epilogue: {
      ...text.epilogue,
      denomination: {
        label: text.epilogue.denomination,
        reference: facts.denomination,
      },
    },
    detail: detailOf(facts, text, need),
    quotes: text.quotes,
  };
}

/** Joins a scientist's facts with each language's text. */
export function localizeScientist(
  facts: ScientistFacts,
  texts: Localized<ScientistText>,
): Localized<Scientist> {
  return localize((language) => scientistIn(facts, texts[language], language));
}
