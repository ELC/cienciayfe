import type { CSSProperties } from "react";

import { END, NAME_FONT, START } from "./constants.js";

/** A rectangle in timeline coordinates: `time` runs along the axis. */
export type Box = { time: number; cross: number; length: number; size: number };

/** Turns time/cross coordinates into CSS for either orientation. */
export function boxStyle(box: Box, horizontal: boolean): CSSProperties {
  return horizontal
    ? { left: box.time, top: box.cross, width: box.length, height: box.size }
    : { top: box.time, left: box.cross, height: box.length, width: box.size };
}

export const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

/** Years between labelled ticks, so labels keep at least 44px apart. */
export const tickStepFor = (scale: number): number =>
  [10, 25, 50, 100].find((step) => step * scale >= 44) ?? 100;

export function tickYears(scale: number): number[] {
  const step = tickStepFor(scale);
  const first = Math.ceil(START / step) * step;
  const count = Math.floor((END - first) / step) + 1;
  return Array.from({ length: count }, (_, index) => first + index * step);
}

let measure: CanvasRenderingContext2D | null = null;

export function nameWidth(name: string): number {
  measure ??= document.createElement("canvas").getContext("2d");
  if (!measure) return name.length * 6.5;
  measure.font = NAME_FONT;
  return measure.measureText(name).width;
}
