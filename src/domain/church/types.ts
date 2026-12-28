import { z } from "zod";

import { QuotesSchema, ReferenceSchema } from "@reference";
import { TextSchema as text } from "@shared";

import { Denomination } from "./denomination.js";

/** A church milestone; `end` makes it a span (e.g. a council). */
export const ChurchEventSchema = z.strictObject({
  start: z.int(),
  end: z.int().optional(),
  title: text,
  denominations: z.array(z.enum(Denomination)).min(1),
  summary: text,
  source: ReferenceSchema,
});

export type ChurchEvent = z.infer<typeof ChurchEventSchema>;

export const ChurchEventListSchema = z.array(ChurchEventSchema);

/** What doesn't depend on language; `id` keys its text per language. */
export const ChurchEventFactsSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  start: z.int(),
  end: z.int().optional(),
  denominations: z.array(z.enum(Denomination)).min(1),
  source: ReferenceSchema,
});

export type ChurchEventFacts = z.infer<typeof ChurchEventFactsSchema>;

export const ChurchEventTextSchema = z.strictObject({
  title: text,
  summary: text,
});

/** One language's words for the church events. */
export const ChurchTextSchema = z.strictObject({
  /** By event `id`. */
  events: z.record(z.string(), ChurchEventTextSchema),
  quotes: QuotesSchema,
});

export type ChurchText = z.infer<typeof ChurchTextSchema>;

/** The church events in one language, with the Quotes their text words. */
export const ChurchHistorySchema = z.strictObject({
  events: ChurchEventListSchema,
  quotes: QuotesSchema,
});

export type ChurchHistory = z.infer<typeof ChurchHistorySchema>;
