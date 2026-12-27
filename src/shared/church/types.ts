import { z } from "zod";

import { ReferenceSchema, TextSchema as text } from "../types.js";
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
