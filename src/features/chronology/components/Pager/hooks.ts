import { type RefObject, useEffect, useLayoutEffect, useState } from "react";

/** Most items a page tries to show; fewer when they don't fit. */
const PAGE_SIZE = 3;

/** A page: where it starts and how many items fit. */
type Window = { start: number; size: number };

/**
 * Items in pages that never scroll: a page starts with as many items as
 * allowed and drops the last one until the panel has no overflow.
 */
export type Pages<T> = {
  /** The items of the current page. */
  items: T[];
  /** Position of the page's first item, for remounting on page change. */
  start: number;
  total: number;
  first: boolean;
  last: boolean;
  next: () => void;
  previous: () => void;
};

/** The first page starts at the item `focus`. `body` is inside the panel
 * (`.detail`) whose overflow decides how many items fit. */
export function usePages<T>(
  all: T[],
  focus: number,
  body: RefObject<HTMLElement | null>,
): Pages<T> {
  const total = all.length;
  const [view, setView] = useState<Window>({ start: focus, size: PAGE_SIZE });
  const { start, size } = view;
  useLayoutEffect(() => {
    const panel = body.current?.closest(".detail");
    const overflows = panel && panel.scrollHeight > panel.clientHeight + 1;
    if (overflows && size > 1) setView({ start, size: size - 1 });
  }, [body, start, size]);
  useEffect(() => {
    const reset = (): void => setView((now) => ({ ...now, size: PAGE_SIZE }));
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, []);
  return {
    items: all.slice(start, start + size),
    start,
    total,
    first: start <= 0,
    last: start + size >= total,
    next: () => setView({ start: start + size, size: PAGE_SIZE }),
    previous: () =>
      setView({ start: Math.max(0, start - PAGE_SIZE), size: PAGE_SIZE }),
  };
}

/** Left and right arrows turn the pages, unless a field is being typed in. */
export function useArrowPages<T>(pages: Pages<T>): void {
  const { next, previous } = pages;
  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if (typing || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, previous]);
}
