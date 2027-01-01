import { z } from "zod";

import { QuotesSchema, ReferenceSchema } from "@reference";
import { nonEmptyArray, TextSchema } from "@shared";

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
  riddle: TextSchema.describe("What they did; no name, faith or dates."),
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
  text: TextSchema,
  reference: ReferenceSchema,
});

export type Claim = z.infer<typeof ClaimSchema>;

export const DetailSchema = z.strictObject({
  biography: z.array(TextSchema).min(2).max(3),
  contributions: z.array(ClaimSchema).min(3).max(5),
  faith: z.array(ClaimSchema).min(2).max(4),
  controversies: z
    .array(ControversySchema)
    .describe("Only documented, sourced disputes; empty hides the section."),
});

export type Detail = z.infer<typeof DetailSchema>;

export const HistoricalImageSchema = z.strictObject({
  src: z.url(),
  alt: TextSchema,
  caption: TextSchema,
  credit: TextSchema,
  source: z.url(),
});

export type HistoricalImage = z.infer<typeof HistoricalImageSchema>;

export const GallerySchema = z
  .record(z.string(), z.array(HistoricalImageSchema).min(1))
  .describe("Images per life event, by key `${year}-${kind}`.");

export type Gallery = z.infer<typeof GallerySchema>;

export const DenominationSchema = z
  .strictObject({
    label: TextSchema,
    reference: ReferenceSchema,
  })
  .describe('Documented tradition or "Desconocida"; a reference backs both.');

export const VerseSchema = z.strictObject({
  text: TextSchema,
  citation: TextSchema,
  translation: TextSchema,
});

export const EpilogueSchema = z.strictObject({
  denomination: DenominationSchema,
  reflection: z.array(TextSchema).min(1),
  verse: VerseSchema,
});

export type Epilogue = z.infer<typeof EpilogueSchema>;

export const ScientistSchema = z
  .strictObject({
    slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    personal: PersonalInformationSchema,
    editorial: EditorialSchema.describe("Not shown as content."),
    life: LifeSchema,
    gallery: GallerySchema,
    epilogue: EpilogueSchema,
    detail: DetailSchema,
    quotes: QuotesSchema,
  })
  .describe("Everything about one scientist in one language.");

export type Scientist = z.infer<typeof ScientistSchema>;

export const ScientistSummarySchema = ScientistSchema.pick({
  slug: true,
  personal: true,
  editorial: true,
})
  .extend({
    names: z
      .array(TextSchema)
      .min(1)
      .describe("The scientist's name in every language, for searching."),
  })
  .describe("What lists show: the catalog, neighbors, featured ones.");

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
