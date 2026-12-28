import type { CSSProperties } from "react";

import type { Field } from "./field.js";
import type {
  HistoricalImage,
  LifeEvent,
  Scientist,
  ScientistSummary,
} from "./types.js";

export const MAX_HOOK_LENGTH = 120;

/** A field's name per Field, in one language. */
export type FieldLabels = Record<Field, string>;

export function formatLifespan(scientist: ScientistSummary): string {
  return `${scientist.personal.born}–${scientist.personal.died ?? ""}`;
}

export function formatLifespanAndField(
  scientist: ScientistSummary,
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

export function summaryOf(scientist: Scientist): ScientistSummary {
  const { slug, personal, editorial } = scientist;
  return { slug, personal, editorial };
}
