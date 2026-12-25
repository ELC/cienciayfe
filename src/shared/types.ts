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

/** `faith` ones show how the work related to the scientist's faith. */
export const ReferencesSchema = z.strictObject({
  scientific: nonEmptyArray(ReferenceSchema),
  faith: nonEmptyArray(ReferenceSchema),
});

export type References = z.infer<typeof ReferencesSchema>;
