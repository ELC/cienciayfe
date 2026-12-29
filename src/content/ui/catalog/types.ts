import { z } from "zod";

import { PageMetaSchema, TextSchema as text } from "@shared";

export const CatalogContentSchema = z.strictObject({
  meta: PageMetaSchema,
  nav: z.strictObject({ catalog: text, random: text }),
  kicker: text,
  title: text,
  legendLabel: text,
  cardMore: text,
  search: z.strictObject({ label: text, empty: text, clear: text }),
});

export type CatalogContent = z.infer<typeof CatalogContentSchema>;
