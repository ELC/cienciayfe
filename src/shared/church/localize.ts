import { localize, type Localized } from "../i18n/index.js";
import {
  type ChurchEvent,
  type ChurchEventFacts,
  ChurchEventListSchema,
  type ChurchText,
} from "./types.js";

function eventsIn(facts: ChurchEventFacts[], text: ChurchText): ChurchEvent[] {
  return facts.map(({ id, ...event }) => {
    const words = text.events[id];
    if (words === undefined) {
      throw new Error(`Church event "${id}" is missing a translation`);
    }
    return { ...event, ...words };
  });
}

/** Joins the church events' facts with each language's text. */
export function localizeChurchEvents(
  facts: ChurchEventFacts[],
  texts: Localized<ChurchText>,
): Localized<ChurchEvent[]> {
  return localize((language) =>
    ChurchEventListSchema.parse(eventsIn(facts, texts[language])),
  );
}
