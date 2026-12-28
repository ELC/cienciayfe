import { z } from "zod";

/** User-facing copy. */
export const TextSchema = z.string().min(1);

export type NonEmptyArray<T> = [T, ...T[]];

export function nonEmptyArray<T extends z.ZodType>(item: T) {
  return z.tuple([item], item);
}
