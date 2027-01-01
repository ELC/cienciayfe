import { z } from "zod";

import { ReferenceSchema } from "@reference";
import { TextSchema } from "@shared";

export const LifeEventKind = {
  Born: "born",
  Studied: "studied",
  Family: "family",
  Work: "work",
  Faith: "faith",
  Discovery: "discovery",
  Published: "published",
  Controversy: "controversy",
  Died: "died",
} as const;
export type LifeEventKind = (typeof LifeEventKind)[keyof typeof LifeEventKind];

export const LifeEventSchema = z.strictObject({
  year: z.int(),
  kind: z.enum(LifeEventKind),
  title: TextSchema,
  place: TextSchema,
  story: TextSchema.describe(
    "Adds context the card doesn't; `*keyword*` marks accent words.",
  ),
  reference: ReferenceSchema,
});

export type LifeEvent = z.infer<typeof LifeEventSchema>;

export const StoryMomentSchema = z
  .strictObject({
    kind: z.enum(LifeEventKind),
    story: TextSchema.describe(
      "Narrative paragraph; `*keyword*` marks words shown in the accent color.",
    ),
    reference: ReferenceSchema,
  })
  .describe("One narrative moment, paired 1:1 with a life event.");

export type StoryMoment = z.infer<typeof StoryMomentSchema>;

export const LifeSchema = z.array(LifeEventSchema).max(20);
