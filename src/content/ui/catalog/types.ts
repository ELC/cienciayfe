import { z } from "zod";

import { PageMetaSchema, TextSchema } from "@shared";

const CatalogNavSchema = z.strictObject({
  catalog: TextSchema,
  random: TextSchema,
});

const SearchContentSchema = z.strictObject({
  label: TextSchema,
  empty: TextSchema,
  clear: TextSchema,
});

export const CatalogContentSchema = z.strictObject({
  meta: PageMetaSchema,
  nav: CatalogNavSchema,
  kicker: TextSchema,
  title: TextSchema,
  legendLabel: TextSchema,
  cardMore: TextSchema,
  search: SearchContentSchema,
});

export type CatalogContent = z.infer<typeof CatalogContentSchema>;
