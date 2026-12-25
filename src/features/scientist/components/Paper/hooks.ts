import { type RefObject, useLayoutEffect, useState } from "react";

/** Collapsed auto-fit tracks still count, so this is the grid's own choice. */
function trackCount(grid: HTMLElement): number {
  return getComputedStyle(grid).gridTemplateColumns.split(" ").length;
}

/** Whether the auto-fit grid has room for a single column only. */
export function useSingleColumn(grid: RefObject<HTMLElement | null>): boolean {
  const [single, setSingle] = useState(false);
  useLayoutEffect(() => {
    const element = grid.current;
    if (element === null) {
      return;
    }
    const observer = new ResizeObserver(() => {
      setSingle(trackCount(element) === 1);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [grid]);
  return single;
}
