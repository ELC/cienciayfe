import type { SizeOf } from "./clusters.js";
import { PAD, PORTRAIT, START } from "./constants.js";
import { clamp } from "./geometry.js";

/** Orientation and zoom (px per year) the chart is drawn at. */
export type Frame = { horizontal: boolean; scale: number };

/** Where one life's lane is drawn. */
export type Track = { frame: Frame; cross: number; laneSize: number };

/** Largest circle, the portrait included. */
const MAX_CIRCLE = 26;

export const timeAt = (scale: number, year: number): number =>
  PAD + (year - START) * scale;

/** The line the bar and circles sit on, across the lane. */
export const lifeCentre = ({ frame, cross, laneSize }: Track): number =>
  frame.horizontal ? cross + laneSize - 15 : cross + laneSize / 2;

export const portraitSize = ({ frame, laneSize }: Track): number =>
  frame.horizontal ? PORTRAIT : clamp(laneSize - 3, 10, PORTRAIT);

/** The first circle carries the portrait; the rest grow with their count. */
export function circleSize(track: Track): SizeOf {
  const portrait = portraitSize(track);
  return (count, index) =>
    index === 0
      ? portrait
      : Math.min(MAX_CIRCLE, 10 + 4 * Math.sqrt(count - 1), portrait);
}
