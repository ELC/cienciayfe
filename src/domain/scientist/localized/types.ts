import { z } from "zod";

import { QuotesSchema, ReferenceSchema } from "@reference";
import { nonEmptyArray, TextSchema } from "@shared";

import { Field } from "../field.js";
import { LifeEventKind } from "../life/index.js";

const SlugSchema = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);

export const PortraitFactsSchema = z.strictObject({
  src: z.string().min(1),
  attribution: z.string().min(1),
});

export const PersonalFactsSchema = z.strictObject({
  born: z.int(),
  died: z.int().optional(),
  field: z.enum(Field),
  portrait: PortraitFactsSchema,
});

export const LifeEventFactsSchema = z.strictObject({
  id: SlugSchema.describe("Keys the event's text in each language file."),
  year: z.int(),
  kind: z.enum(LifeEventKind),
  reference: ReferenceSchema,
});

export const ImageFactsSchema = z.strictObject({
  src: z.url(),
  source: z.url(),
});

export const ClaimFactsSchema = z.strictObject({ reference: ReferenceSchema });

export const ControversyFactsSchema = z.strictObject({
  references: nonEmptyArray(ReferenceSchema),
});

export const DetailFactsSchema = z.strictObject({
  contributions: z.array(ClaimFactsSchema),
  faith: z.array(ClaimFactsSchema),
  controversies: z.array(ControversyFactsSchema),
});

export const EditorialFactsSchema = z.strictObject({
  verified: z.boolean(),
  featured: z.boolean(),
});

export const ScientistFactsSchema = z
  .strictObject({
    slug: SlugSchema,
    personal: PersonalFactsSchema,
    editorial: EditorialFactsSchema,
    life: z.array(LifeEventFactsSchema),
    gallery: z
      .record(z.string(), z.array(ImageFactsSchema).min(1))
      .describe("Images per life event, by key `${year}-${kind}`."),
    denomination: ReferenceSchema,
    detail: DetailFactsSchema,
  })
  .describe(
    "What doesn't depend on language: dates, images, sources and their " +
      "Quotes, which stay in the source's own language.",
  );

export type ScientistFacts = z.infer<typeof ScientistFactsSchema>;

export const LifeEventTextSchema = z.strictObject({
  title: TextSchema,
  place: TextSchema,
  story: TextSchema.describe(
    "`*keyword*` marks accent words; `[Name](slug)` links a scientist.",
  ),
});

export const ImageTextSchema = z.strictObject({
  alt: TextSchema,
  caption: TextSchema,
  credit: TextSchema,
});

export const VerseTextSchema = z.strictObject({
  text: TextSchema,
  citation: TextSchema,
  translation: TextSchema,
});

export const EpilogueTextSchema = z.strictObject({
  denomination: TextSchema,
  reflection: z.array(TextSchema).min(1),
  verse: VerseTextSchema,
});

export const ControversyTextSchema = z.strictObject({
  title: TextSchema,
  summary: TextSchema,
});

export const DetailTextSchema = z.strictObject({
  biography: z.array(TextSchema),
  contributions: z.array(TextSchema),
  faith: z.array(TextSchema),
  controversies: z.array(ControversyTextSchema),
});

export const PersonalTextSchema = z.strictObject({
  name: TextSchema,
  hook: TextSchema,
  riddle: TextSchema.describe(
    "A fun fact for guessing who; no name, faith or dates.",
  ),
  portraitAlt: TextSchema,
});

export const ScientistTextSchema = z
  .strictObject({
    personal: PersonalTextSchema,
    life: z
      .record(z.string(), LifeEventTextSchema)
      .describe("By life event `id`."),
    gallery: z
      .record(z.string(), z.array(ImageTextSchema))
      .describe("By gallery key, in the same order as the facts' images."),
    epilogue: EpilogueTextSchema,
    detail: DetailTextSchema.describe(
      "In the same order as the facts' claims and controversies.",
    ),
    quotes: QuotesSchema,
  })
  .describe("One language's words for a scientist, matched to the facts.");

export type ScientistText = z.infer<typeof ScientistTextSchema>;
