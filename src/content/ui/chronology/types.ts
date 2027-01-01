import { z } from "zod";

import { PageMetaSchema, TextSchema } from "@shared";

export const PageContentSchema = z.strictObject({
  title: TextSchema,
  zoomIn: TextSchema,
  zoomOut: TextSchema,
});

export const LifeContentSchema = z.strictObject({
  posthumous: TextSchema,
  moment: TextSchema,
  moments: TextSchema,
  fullStory: TextSchema,
  next: TextSchema,
  previous: TextSchema,
});

export const ChurchContentSchema = z.strictObject({
  title: TextSchema,
  kind: TextSchema,
  source: TextSchema,
});

const ChronologyNavSchema = z.strictObject({ chronology: TextSchema });

export const ChronologyContentSchema = z
  .strictObject({
    meta: PageMetaSchema,
    nav: ChronologyNavSchema,
    page: PageContentSchema,
    life: LifeContentSchema,
    church: ChurchContentSchema,
    close: TextSchema,
  })
  .describe("The page's UI copy, kept out of components for translation.");

export type ChronologyContent = z.infer<typeof ChronologyContentSchema>;
