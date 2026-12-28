import { z } from "zod";

import { TextSchema as text } from "@shared";

export const PageMetaSchema = z.strictObject({
  title: text,
  description: text,
});

export type PageMeta = z.infer<typeof PageMetaSchema>;

export const SeoContentSchema = z.strictObject({
  home: PageMetaSchema,
  catalog: PageMetaSchema,
  chronology: PageMetaSchema,
  about: PageMetaSchema,
});

export type SeoContent = z.infer<typeof SeoContentSchema>;

/** One language's page metadata. */
export const AppDictionarySchema = z.strictObject({
  seo: SeoContentSchema,
});

export type AppDictionary = z.infer<typeof AppDictionarySchema>;
