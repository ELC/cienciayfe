import { z } from "zod";

import { QuotesSchema, ReferenceSchema } from "@reference";
import { nonEmptyArray, TextSchema as text } from "@shared";

import { Field } from "./field.js";
import { LifeSchema, mentionProblems } from "./life/index.js";
import { MAX_HOOK_LENGTH } from "./scientist.js";

export const ControversySchema = z.strictObject({
  title: z.string().min(1),
  summary: z.string().min(1),
  references: nonEmptyArray(ReferenceSchema),
});

export type Controversy = z.infer<typeof ControversySchema>;

export const PortraitSchema = z.strictObject({
  src: z.string().min(1),
  alt: z.string().min(1),
  attribution: z.string().min(1),
});

export type Portrait = z.infer<typeof PortraitSchema>;

export const PersonalInformationSchema = z.strictObject({
  name: z.string().min(1),
  born: z.int(),
  died: z.int().optional(),
  field: z.enum(Field),
  hook: z.string().min(1).max(MAX_HOOK_LENGTH),
  portrait: PortraitSchema,
});

export type PersonalInformation = z.infer<typeof PersonalInformationSchema>;

export const EditorialSchema = z.strictObject({
  verified: z.boolean(),
  featured: z.boolean(),
});

export type Editorial = z.infer<typeof EditorialSchema>;

export {
  type LifeEvent,
  LifeEventKind,
  LifeEventSchema,
  LifeSchema,
  type StoryMoment,
  StoryMomentSchema,
} from "./life/index.js";

export const ClaimSchema = z.strictObject({
  text,
  reference: ReferenceSchema,
});

export type Claim = z.infer<typeof ClaimSchema>;

/** Only documented, sourced disputes; an empty list hides the section. */
export const DetailSchema = z.strictObject({
  biography: z.array(text).min(2).max(3),
  contributions: z.array(ClaimSchema).min(3).max(5),
  faith: z.array(ClaimSchema).min(2).max(4),
  controversies: z.array(ControversySchema),
});

export type Detail = z.infer<typeof DetailSchema>;

export const HistoricalImageSchema = z.strictObject({
  src: z.url(),
  alt: text,
  caption: text,
  credit: text,
  source: z.url(),
});

export type HistoricalImage = z.infer<typeof HistoricalImageSchema>;

/** Images per life event, by key `${year}-${kind}`. */
export const GallerySchema = z.record(
  z.string(),
  z.array(HistoricalImageSchema).min(1),
);

export type Gallery = z.infer<typeof GallerySchema>;

/** Documented tradition or "Desconocida"; the reference backs either. */
export const DenominationSchema = z.strictObject({
  label: text,
  reference: ReferenceSchema,
});

export const VerseSchema = z.strictObject({
  text,
  citation: text,
  translation: text,
});

export const EpilogueSchema = z.strictObject({
  denomination: DenominationSchema,
  reflection: z.array(text).min(1),
  verse: VerseSchema,
});

export type Epilogue = z.infer<typeof EpilogueSchema>;

/** Everything about one scientist in one language. */
export const ScientistSchema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  personal: PersonalInformationSchema,
  /** Not shown as content. */
  editorial: EditorialSchema,
  life: LifeSchema,
  gallery: GallerySchema,
  epilogue: EpilogueSchema,
  detail: DetailSchema,
  quotes: QuotesSchema,
});

export type Scientist = z.infer<typeof ScientistSchema>;

/** What lists of scientists show: the catalog, neighbors, featured ones. */
export const ScientistSummarySchema = ScientistSchema.pick({
  slug: true,
  personal: true,
  editorial: true,
}).extend({
  /** The scientist's name in every language, for searching by any of them. */
  names: z.array(text).min(1),
});

export type ScientistSummary = z.infer<typeof ScientistSummarySchema>;

export const ScientistListSchema = z
  .array(ScientistSchema)
  .min(1)
  .refine((list) => new Set(list.map((s) => s.slug)).size === list.length, {
    message: "Scientist slugs must be unique",
  })
  .superRefine((list, context) => {
    const lives = Object.fromEntries(list.map((s) => [s.slug, s.life]));
    for (const message of mentionProblems(lives)) {
      context.addIssue({ code: "custom", message });
    }
  });
