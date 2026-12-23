import { z } from "zod";

import { TextSchema as text } from "@shared";

export const ScientistContentSchema = z.strictObject({
  notFound: text,
  comingSoon: text,
  back: text,
});

export type ScientistContent = z.infer<typeof ScientistContentSchema>;
