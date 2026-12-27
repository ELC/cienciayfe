import { z } from "zod";

import { TextSchema as text } from "@shared";

/** Offers a reader the page in their browser's language. */
export const SuggestionContentSchema = z.strictObject({
  prompt: text,
  switchTo: text,
  stay: text,
  note: text,
});

export const LanguageContentSchema = z.strictObject({
  label: text,
  suggestion: SuggestionContentSchema,
});

export type LanguageContent = z.infer<typeof LanguageContentSchema>;
