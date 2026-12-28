import { z } from "zod";

/** User-facing copy. */
export const TextSchema = z.string().min(1);

/** How a page presents itself to search engines and link previews. */
export const PageMetaSchema = z.strictObject({
  title: TextSchema,
  description: TextSchema,
});

export type PageMeta = z.infer<typeof PageMetaSchema>;

export type NonEmptyArray<T> = [T, ...T[]];

export function nonEmptyArray<T extends z.ZodType>(item: T) {
  return z.tuple([item], item);
}
