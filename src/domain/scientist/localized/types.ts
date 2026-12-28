import { z } from "zod";

import { QuotesSchema, ReferenceSchema } from "@reference";
import { nonEmptyArray, TextSchema as text } from "@shared";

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

/** `id` keys the event's text in each language file. */
export const LifeEventFactsSchema = z.strictObject({
  id: SlugSchema,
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

/**
 * What doesn't depend on language: dates, images, sources and their Quotes,
 * which stay in the source's own language.
 */
export const ScientistFactsSchema = z.strictObject({
  slug: SlugSchema,
  personal: PersonalFactsSchema,
  editorial: z.strictObject({ verified: z.boolean(), featured: z.boolean() }),
  life: z.array(LifeEventFactsSchema),
  /** Images per life event, by key `${year}-${kind}`. */
  gallery: z.record(z.string(), z.array(ImageFactsSchema).min(1)),
  denomination: ReferenceSchema,
  detail: DetailFactsSchema,
});

export type ScientistFacts = z.infer<typeof ScientistFactsSchema>;

export const LifeEventTextSchema = z.strictObject({
  title: text,
  place: text,
  /** `*keyword*` marks accent words; `[Name](slug)` links a scientist. */
  story: text,
});

export const ImageTextSchema = z.strictObject({
  alt: text,
  caption: text,
  credit: text,
});

export const EpilogueTextSchema = z.strictObject({
  denomination: text,
  reflection: z.array(text).min(1),
  verse: z.strictObject({ text, citation: text, translation: text }),
});

export const DetailTextSchema = z.strictObject({
  biography: z.array(text),
  contributions: z.array(text),
  faith: z.array(text),
  controversies: z.array(z.strictObject({ title: text, summary: text })),
});

/** One language's words for a scientist, matched to the facts by key. */
export const ScientistTextSchema = z.strictObject({
  personal: z.strictObject({ name: text, hook: text, portraitAlt: text }),
  /** By life event `id`. */
  life: z.record(z.string(), LifeEventTextSchema),
  /** By gallery key, in the same order as the facts' images. */
  gallery: z.record(z.string(), z.array(ImageTextSchema)),
  epilogue: EpilogueTextSchema,
  /** In the same order as the facts' claims and controversies. */
  detail: DetailTextSchema,
  quotes: QuotesSchema,
});

export type ScientistText = z.infer<typeof ScientistTextSchema>;
