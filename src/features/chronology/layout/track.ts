import type { SizeOf } from "./clusters.js";
import { PAD, PORTRAIT, START } from "./constants.js";
import { clamp } from "./geometry.js";

/** The zoom (px per year) the chart is drawn at. */
export type Frame = { scale: number };

/** Where one life's lane is drawn. */
export type Track = { frame: Frame; cross: number; laneSize: number };

/** A lone moment's circle, and the one every group of moments shares. */
const SINGLE_CIRCLE = 12;
const GROUP_CIRCLE = 22;

export const timeAt = (scale: number, year: number): number =>
  PAD + (year - START) * scale;

/** The line the bar and circles sit on, across the lane. */
export const lifeCentre = ({ cross, laneSize }: Track): number =>
  cross + laneSize / 2;

export const portraitSize = ({ laneSize }: Track): number =>
  clamp(laneSize - 3, 10, PORTRAIT);

/** The first circle carries the portrait; a group is one fixed, larger size
 * whatever its count (the number tells it), a lone moment a small one. */
export function circleSize(track: Track): SizeOf {
  const portrait = portraitSize(track);
  return (count, index) => {
    if (index === 0) return portrait;
    return Math.min(count > 1 ? GROUP_CIRCLE : SINGLE_CIRCLE, portrait);
  };
}
