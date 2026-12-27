import { z } from "zod";

/** User-facing copy; one day a translation key. */
export const TextSchema = z.string().min(1);

export type NonEmptyArray<T> = [T, ...T[]];

export function nonEmptyArray<T extends z.ZodType>(item: T) {
  return z.tuple([item], item);
}

/** `quote`: verbatim words on the page, highlighted via `#:~:text=`. */
export const ReferenceSchema = z.strictObject({
  title: z.string().min(1),
  url: z.url(),
  quote: TextSchema,
});

export type Reference = z.infer<typeof ReferenceSchema>;

/** BCP 47 code as Google Translate reports it, e.g. `fr`, `la`, `zh-CN`. */
const SourceLanguageSchema = z.string().regex(/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/);

/**
 * A Quote on a page in another language: `from` is the page's language and
 * `wording` the Quote as Google Translate renders the page.
 */
export const TranslatedQuoteSchema = z.strictObject({
  quote: TextSchema,
  from: SourceLanguageSchema,
  wording: TextSchema,
});

export type TranslatedQuote = z.infer<typeof TranslatedQuoteSchema>;

/**
 * Written by `npm run quotes:translate`, or by hand where it can't find the
 * wording. Quotes in the reader's language, or on pages Google can't
 * translate, aren't listed.
 */
export const QuotesSchema = z.array(TranslatedQuoteSchema);

export type Quotes = z.infer<typeof QuotesSchema>;

/** `faith` ones show how the work related to the scientist's faith. */
export const ReferencesSchema = z.strictObject({
  scientific: nonEmptyArray(ReferenceSchema),
  faith: nonEmptyArray(ReferenceSchema),
});

export type References = z.infer<typeof ReferencesSchema>;
