import { z } from "zod";

/** User-facing copy; one day a translation key. */
export const TextSchema = z.string().min(1);

export type NonEmptyArray<T> = [T, ...T[]];

export function nonEmptyArray<T extends z.ZodType>(item: T) {
  return z.tuple([item], item);
}

export const VerifiedReferenceSchema = z.strictObject({
  title: z.string().min(1),
  url: z.url(),
});

export type VerifiedReference = z.infer<typeof VerifiedReferenceSchema>;

/** A reference whose permanent link has not been sourced and reviewed yet. */
export const UnverifiedReferenceSchema = z.strictObject({
  title: z.string().min(1),
});

export type UnverifiedReference = z.infer<typeof UnverifiedReferenceSchema>;

export const ReferenceSchema = z.union([VerifiedReferenceSchema, UnverifiedReferenceSchema]);

export type Reference = z.infer<typeof ReferenceSchema>;

/** Scientific references document the contribution; faith references show how the work related to the scientist's faith. */
export const ReferencesSchema = z.object({
  scientific: nonEmptyArray(ReferenceSchema),
  faith: nonEmptyArray(ReferenceSchema),
});

export type References = z.infer<typeof ReferencesSchema>;

export const ScholarCitationSchema = z.strictObject({
  user: z.string().min(1),
  citation: z.string().min(1),
});

export type ScholarCitation = z.infer<typeof ScholarCitationSchema>;
