import { z } from "zod";

import { nonEmptyArray, ReferenceSchema, ReferencesSchema } from "../types.js";
import { Field } from "./disciplinaryField.js";
import { MAX_HOOK_LENGTH } from "./scientist.js";

export const ControversySchema = z.strictObject({
  title: z.string().min(1),
  summary: z.string().min(1),
  references: nonEmptyArray(ReferenceSchema),
});

export type Controversy = z.infer<typeof ControversySchema>;

export const PortraitSchema = z.strictObject({
  src: z.string().min(1),
  alt: z.string().min(1),
  attribution: z.string().min(1),
});

export type Portrait = z.infer<typeof PortraitSchema>;

export const PersonalInformationSchema = z.strictObject({
  name: z.string().min(1),
  born: z.int(),
  died: z.int().optional(),
  field: z.enum(Field),
  hook: z.string().min(1).max(MAX_HOOK_LENGTH),
  portrait: PortraitSchema,
});

export type PersonalInformation = z.infer<typeof PersonalInformationSchema>;

/** Not shown as content. */
export const EditorialSchema = z.strictObject({
  verified: z.boolean(),
  featured: z.boolean(),
});

export type Editorial = z.infer<typeof EditorialSchema>;

export const ScientistSchema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  personal: PersonalInformationSchema,
  references: ReferencesSchema,
  controversies: z.array(ControversySchema),
  editorial: EditorialSchema,
});

export type Scientist = z.infer<typeof ScientistSchema>;

export const ScientistListSchema = z
  .array(ScientistSchema)
  .min(1)
  .refine((list) => new Set(list.map((s) => s.slug)).size === list.length, {
    message: "Scientist slugs must be unique",
  });
