import { z } from "zod";

import { TextSchema } from "@shared";

export const SuggestionContentSchema = z
  .strictObject({
    prompt: TextSchema,
    switchTo: TextSchema,
    stay: TextSchema,
    note: TextSchema,
  })
  .describe("Offers a reader the page in their browser's language.");

export const LanguageContentSchema = z.strictObject({
  label: TextSchema,
  suggestion: SuggestionContentSchema,
});

export type LanguageContent = z.infer<typeof LanguageContentSchema>;
