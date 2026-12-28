import { type ScientistContent, ScientistContentSchema } from "./types.js";

export function isScientistContent(value: unknown): value is ScientistContent {
  return ScientistContentSchema.safeParse(value).success;
}
