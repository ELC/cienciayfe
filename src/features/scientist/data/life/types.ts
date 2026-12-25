import { z } from "zod";

import { ReferenceSchema, TextSchema as text } from "@shared";

import { mentionProblems } from "./mentions.js";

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
  title: text,
  place: text,
  /** Adds context the card doesn't; `*keyword*` marks accent words. */
  story: text,
  reference: ReferenceSchema,
});

export type LifeEvent = z.infer<typeof LifeEventSchema>;

/** one narrative moment, paired 1:1 with a life event. */
export const StoryMomentSchema = z.strictObject({
  kind: z.enum(LifeEventKind),
  /** Narrative paragraph; `*keyword*` marks words shown in the accent color. */
  story: text,
  reference: ReferenceSchema,
});

export type StoryMoment = z.infer<typeof StoryMomentSchema>;

export const LivesSchema = z
  .record(z.string(), z.array(LifeEventSchema).max(20))
  .superRefine((lives, context) => {
    for (const message of mentionProblems(lives)) {
      context.addIssue({ code: "custom", message });
    }
  });

export type Lives = z.infer<typeof LivesSchema>;
