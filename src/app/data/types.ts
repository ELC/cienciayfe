import type { LinkOptions, RegisteredRouter } from "@tanstack/react-router";
import { z } from "zod";

import { TextSchema as text } from "@shared";

export const NavContentSchema = z.strictObject({
  home: text,
  catalog: text,
  randomScientist: text,
  chronology: text,
  about: text,
});

export const AppContentSchema = z.strictObject({
  navLabel: text,
  nav: NavContentSchema,
});

export type AppContent = z.infer<typeof AppContentSchema>;

export const PageMetaSchema = z.strictObject({
  title: text,
  description: text,
});

export type PageMeta = z.infer<typeof PageMetaSchema>;

export const SeoContentSchema = z.strictObject({
  siteName: text,
  home: PageMetaSchema,
  catalog: PageMetaSchema,
  chronology: PageMetaSchema,
  about: PageMetaSchema,
});

export type SeoContent = z.infer<typeof SeoContentSchema>;

/** One language's app shell copy and page metadata. */
export const AppDictionarySchema = z.strictObject({
  app: AppContentSchema,
  seo: SeoContentSchema,
});

export type AppDictionary = z.infer<typeof AppDictionarySchema>;

export const NavEntrySchema = z.strictObject({
  label: text,
  link: z.custom<LinkOptions<RegisteredRouter, string, "/">>(),
});

export type NavEntry = z.infer<typeof NavEntrySchema>;
