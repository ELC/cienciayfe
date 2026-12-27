import { z } from "zod";

import { QuotesSchema, ReferenceSchema, TextSchema as text } from "../types.js";
import { Denomination } from "./denomination/index.js";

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
