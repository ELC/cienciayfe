import { z } from "zod";

import { TextSchema as text } from "@shared";

export const CatalogContentSchema = z.strictObject({
  kicker: text,
  title: text,
  legendLabel: text,
  cardMore: text,
});

export type CatalogContent = z.infer<typeof CatalogContentSchema>;
