import { z } from "zod";

import { nonEmptyArray, TextSchema as text } from "@shared";

export const AboutContentSchema = z.strictObject({
  title: text,
  paragraphs: nonEmptyArray(text),
});

export type AboutContent = z.infer<typeof AboutContentSchema>;
