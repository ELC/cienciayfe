import { z } from "zod";

import { Denomination } from "@church";
import { Field, LifeEventKind } from "@scientist";
import { TextSchema as text } from "@shared";

/** The names of the domain's enums, in one language. */
export const LabelsSchema = z.strictObject({
  fields: z.record(z.enum(Field), text),
  kinds: z.record(z.enum(LifeEventKind), text),
  denominations: z.record(z.enum(Denomination), text),
});

export type Labels = z.infer<typeof LabelsSchema>;
