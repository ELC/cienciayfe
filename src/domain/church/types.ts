import { z } from "zod";

import { QuotesSchema, ReferenceSchema } from "@reference";
import { TextSchema } from "@shared";

import { Denomination } from "./denomination.js";

export const ChurchEventSchema = z
  .strictObject({
    start: z.int(),
    end: z.int().optional(),
    title: TextSchema,
    denominations: z.array(z.enum(Denomination)).min(1),
    summary: TextSchema,
    source: ReferenceSchema,
  })
  .describe("A church milestone; `end` makes it a span (e.g. a council).");

export type ChurchEvent = z.infer<typeof ChurchEventSchema>;

export const ChurchEventListSchema = z.array(ChurchEventSchema);

export const ChurchEventFactsSchema = z
  .strictObject({
    id: z
      .string()
      .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
      .describe("Keys the event's text per language."),
    start: z.int(),
    end: z.int().optional(),
    denominations: z.array(z.enum(Denomination)).min(1),
    source: ReferenceSchema,
  })
  .describe("What doesn't depend on language.");

export type ChurchEventFacts = z.infer<typeof ChurchEventFactsSchema>;

export const ChurchEventTextSchema = z.strictObject({
  title: TextSchema,
  summary: TextSchema,
});

export const ChurchTextSchema = z
  .strictObject({
    events: z
      .record(z.string(), ChurchEventTextSchema)
      .describe("By event `id`."),
    quotes: QuotesSchema,
  })
  .describe("One language's words for the church events.");

export type ChurchText = z.infer<typeof ChurchTextSchema>;

export const ChurchHistorySchema = z
  .strictObject({
    events: ChurchEventListSchema,
    quotes: QuotesSchema,
  })
  .describe("The church events in one language, with the Quotes in them.");

export type ChurchHistory = z.infer<typeof ChurchHistorySchema>;
