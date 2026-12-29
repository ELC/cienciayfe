import type { CSSProperties } from "react";

import type { Field } from "./field.js";
import type {
  HistoricalImage,
  LifeEvent,
  Scientist,
  ScientistSummary,
} from "./types.js";

export const MAX_HOOK_LENGTH = 120;

/** What every list item has, whether a full scientist or a summary. */
export type ListedScientist = Pick<
  Scientist,
  "slug" | "personal" | "editorial"
>;

/** A field's name per Field, in one language. */
export type FieldLabels = Record<Field, string>;

export function formatLifespan(scientist: ListedScientist): string {
  return `${scientist.personal.born}–${scientist.personal.died ?? ""}`;
}

export function formatLifespanAndField(
  scientist: ListedScientist,
  fields: FieldLabels,
): string {
  const field = fields[scientist.personal.field];
  return `${formatLifespan(scientist)} · ${field}`;
}

/** Sets `--field` to the field's color token. */
export function fieldColorStyle(field: Field): CSSProperties {
  return { "--field": `var(--field-${field})` } as CSSProperties;
}

/** The images shown with one of the scientist's life events. */
export function galleryOf(
  scientist: Scientist,
  event: LifeEvent,
): HistoricalImage[] {
  return scientist.gallery[`${event.year}-${event.kind}`] ?? [];
}

/** `names`: the scientist's name in every language. */
export function summaryOf(
  scientist: Scientist,
  names: string[],
): ScientistSummary {
  const { slug, personal, editorial } = scientist;
  return { slug, personal, editorial, names };
}
