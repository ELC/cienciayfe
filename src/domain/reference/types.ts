import { z } from "zod";

import { nonEmptyArray, TextSchema } from "@shared";

export const ReferenceSchema = z.strictObject({
  title: z.string().min(1),
  url: z.url(),
  quote: TextSchema.describe(
    "Verbatim words on the page, highlighted via `#:~:text=`.",
  ),
});

export type Reference = z.infer<typeof ReferenceSchema>;

const SourceLanguageSchema = z
  .string()
  .regex(/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/)
  .describe("BCP 47 code as Google Translate reports it: `fr`, `la`, `zh-CN`.");

export const TranslatedQuoteSchema = z
  .strictObject({
    quote: TextSchema,
    from: SourceLanguageSchema.describe("The page's language."),
    wording: TextSchema.describe(
      "The Quote as Google Translate renders the page.",
    ),
  })
  .describe("A Quote on a page in another language.");

export type TranslatedQuote = z.infer<typeof TranslatedQuoteSchema>;

export const QuotesSchema = z
  .array(TranslatedQuoteSchema)
  .describe(
    "Written by `npm run quotes:translate`, or by hand where it can't find " +
      "the wording. Quotes in the reader's language, or on pages Google " +
      "can't translate, aren't listed.",
  );

export type Quotes = z.infer<typeof QuotesSchema>;

export const ReferencesSchema = z.strictObject({
  scientific: nonEmptyArray(ReferenceSchema),
  faith: nonEmptyArray(ReferenceSchema).describe(
    "Show how the work related to the scientist's faith.",
  ),
});

export type References = z.infer<typeof ReferencesSchema>;
