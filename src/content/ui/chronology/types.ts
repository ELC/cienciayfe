import { z } from "zod";

import { PageMetaSchema, TextSchema as text } from "@shared";

export const PageContentSchema = z.strictObject({
  title: text,
  zoomIn: text,
  zoomOut: text,
});

export const LifeContentSchema = z.strictObject({
  posthumous: text,
  moment: text,
  moments: text,
  fullStory: text,
  next: text,
  previous: text,
});

export const ChurchContentSchema = z.strictObject({
  title: text,
  kind: text,
  source: text,
});

/** The page's UI copy, kept out of components for translation. */
export const ChronologyContentSchema = z.strictObject({
  meta: PageMetaSchema,
  nav: z.strictObject({ chronology: text }),
  page: PageContentSchema,
  life: LifeContentSchema,
  church: ChurchContentSchema,
  close: text,
});

export type ChronologyContent = z.infer<typeof ChronologyContentSchema>;
