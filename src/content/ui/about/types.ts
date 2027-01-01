import { z } from "zod";

import { nonEmptyArray, PageMetaSchema, TextSchema } from "@shared";

const AboutNavSchema = z.strictObject({ about: TextSchema });

export const AboutContentSchema = z.strictObject({
  meta: PageMetaSchema,
  nav: AboutNavSchema,
  title: TextSchema,
  paragraphs: nonEmptyArray(TextSchema),
});

export type AboutContent = z.infer<typeof AboutContentSchema>;
