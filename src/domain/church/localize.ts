import {
  type ChurchEventFacts,
  type ChurchHistory,
  ChurchHistorySchema,
  type ChurchText,
} from "./types.js";

/** Joins the church events' facts with one language's text. */
export function churchHistoryIn(
  facts: ChurchEventFacts[],
  text: ChurchText,
): ChurchHistory {
  const events = facts.map(({ id, ...event }) => {
    const words = text.events[id];
    if (words === undefined) {
      throw new Error(`Church event "${id}" is missing a translation`);
    }
    return { ...event, ...words };
  });
  return ChurchHistorySchema.parse({ events, quotes: text.quotes });
}
