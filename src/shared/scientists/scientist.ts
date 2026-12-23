import type { CSSProperties } from "react";

import { type Field, fieldLabels } from "./disciplinaryField.js";
import type { Scientist } from "./types.js";

export const MAX_HOOK_LENGTH = 120;

export function formatLifespan(scientist: Scientist): string {
  return `${scientist.born}–${scientist.died ?? ""}`;
}

export function formatLifespanAndField(scientist: Scientist): string {
  return `${formatLifespan(scientist)} · ${fieldLabels[scientist.field]}`;
}

/** Exposes the field's color token as `--field` for the component's styles. */
export function fieldStyle(field: Field): CSSProperties {
  return { "--field": `var(--field-${field})` } as CSSProperties;
}
