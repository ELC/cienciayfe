import { z } from "zod";

import { nonEmptyArray, PageMetaSchema, TextSchema as text } from "@shared";

export const AboutContentSchema = z.strictObject({
  meta: PageMetaSchema,
  title: text,
  paragraphs: nonEmptyArray(text),
});

export type AboutContent = z.infer<typeof AboutContentSchema>;
