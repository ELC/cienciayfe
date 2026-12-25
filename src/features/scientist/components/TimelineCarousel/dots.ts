export const MAX_DOTS = 5;
const EDGE_SHRINK = 0.4;

export type DotLook = { grow: number; scale: number };

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** First visible dot, fractional so the 5-dot window glides with the swipe. */
export function windowStart(count: number, progress: number): number {
  const center = Math.floor(MAX_DOTS / 2);
  return clamp(progress - center, 0, Math.max(count - MAX_DOTS, 0));
}

/** Dots shrink at a window edge that hides more, and vanish past it. */
export function dotLook(
  index: number,
  count: number,
  progress: number,
): DotLook {
  const start = windowStart(count, progress);
  const offset = index - start;
  const last = Math.min(count, MAX_DOTS) - 1;
  const hiddenBefore = Math.min(start, 1);
  const hiddenAfter = Math.min(count - MAX_DOTS - start, 1);
  const shrinkBefore = hiddenBefore * clamp(1 - offset, 0, 1);
  const shrinkAfter = Math.max(hiddenAfter, 0) * clamp(offset - last + 1, 0, 1);
  const shown = clamp(Math.min(offset + 1, last + 1 - offset), 0, 1);
  const scale = (1 - EDGE_SHRINK * Math.max(shrinkBefore, shrinkAfter)) * shown;
  const grow = Math.max(0, 1 - Math.abs(index - progress));
  return { grow, scale };
}
