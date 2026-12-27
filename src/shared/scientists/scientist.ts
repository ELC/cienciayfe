import type { CSSProperties } from "react";

import { type Field, fieldLabels } from "./disciplinaryField.js";
import type { HistoricalImage, LifeEvent, Scientist } from "./types.js";

export const MAX_HOOK_LENGTH = 120;

export function formatLifespan(scientist: Scientist): string {
  return `${scientist.personal.born}–${scientist.personal.died ?? ""}`;
}

export function formatLifespanAndField(scientist: Scientist): string {
  return `${formatLifespan(scientist)} · ${fieldLabels[scientist.personal.field]}`;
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
