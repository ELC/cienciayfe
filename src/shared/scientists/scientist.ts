import type { CSSProperties } from "react";

import type { Language } from "../i18n/index.js";
import { type Field, fieldLabels } from "./field/index.js";
import type { HistoricalImage, LifeEvent, Scientist } from "./types.js";

export const MAX_HOOK_LENGTH = 120;

export function formatLifespan(scientist: Scientist): string {
  return `${scientist.personal.born}–${scientist.personal.died ?? ""}`;
}

export function formatLifespanAndField(
  scientist: Scientist,
  language: Language,
): string {
  const field = fieldLabels[language][scientist.personal.field];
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
