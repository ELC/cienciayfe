import { z } from "zod";

import { PageMetaSchema, TextSchema as text } from "@shared";

export const HomeContentSchema = z.strictObject({
  meta: PageMetaSchema,
  nav: z.strictObject({ home: text }),
  hero: z.strictObject({
    kicker: text,
    title: text,
    tagline: text,
    cta: text,
    scrollHint: text,
  }),
  intro: z.strictObject({
    title: text,
    text,
    link: text,
  }),
  featured: z.strictObject({
    title: text,
    link: text,
    more: text,
  }),
  closing: z.strictObject({
    title: text,
    text,
    cta: text,
  }),
});

export type HomeContent = z.infer<typeof HomeContentSchema>;
