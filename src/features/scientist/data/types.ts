import { z } from "zod";

import {
  ControversySchema,
  ReferenceSchema,
  TextSchema as text,
} from "@shared";

import { LifeEventKind, LifeEventSchema } from "./life/index.js";

export {
  type LifeEvent,
  LifeEventKind,
  LifeEventSchema,
  type Lives,
  LivesSchema,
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

export const DetailsSchema = z.record(z.string(), DetailSchema);

export const HistoricalImageSchema = z.strictObject({
  src: z.url(),
  alt: text,
  caption: text,
  credit: text,
  source: z.url(),
});

export type HistoricalImage = z.infer<typeof HistoricalImageSchema>;

/** Images per scientist slug, then per event key `${year}-${kind}`. */
export const GalleriesSchema = z.record(
  z.string(),
  z.record(z.string(), z.array(HistoricalImageSchema).min(1)),
);

export type Galleries = z.infer<typeof GalleriesSchema>;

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

export const EpiloguesSchema = z.record(z.string(), EpilogueSchema);

/** Everything about one scientist, written in `scientists/<slug>.ts`. */
export const ScientistDataSchema = z.strictObject({
  life: z.array(LifeEventSchema),
  gallery: z.record(z.string(), z.array(HistoricalImageSchema).min(1)),
  epilogue: EpilogueSchema,
  detail: DetailSchema,
});
export type ScientistData = z.input<typeof ScientistDataSchema>;

export const AppendixContentSchema = z.strictObject({
  jump: text,
  title: text,
  biography: text,
  contributions: text,
  faith: text,
  controversies: text,
  references: text,
});

export const NeighborsContentSchema = z.strictObject({
  title: text,
  previous: text,
  next: text,
});

export const TimelineContentSchema = z.strictObject({
  label: text,
  kinds: z.record(z.enum(LifeEventKind), text),
});

/** The page's UI copy, kept out of components for translation. */
export const ScientistContentSchema = z.strictObject({
  notFound: text,
  back: text,
  appendix: AppendixContentSchema,
  epilogueTitle: text,
  neighbors: NeighborsContentSchema,
  timeline: TimelineContentSchema,
  closeGallery: text,
});

export type ScientistContent = z.infer<typeof ScientistContentSchema>;
