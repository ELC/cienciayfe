import { z } from "zod";

import { Denomination } from "@church";
import { Field, LifeEventKind } from "@scientist";
import { TextSchema } from "@shared";

export const LabelsSchema = z
  .strictObject({
    fields: z.record(z.enum(Field), TextSchema),
    kinds: z.record(z.enum(LifeEventKind), TextSchema),
    denominations: z.record(z.enum(Denomination), TextSchema),
  })
  .describe("The names of the domain's enums, in one language.");

export type Labels = z.infer<typeof LabelsSchema>;
