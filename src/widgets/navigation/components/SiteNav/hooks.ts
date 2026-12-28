import { useRouterState } from "@tanstack/react-router";
import { type RefObject, useLayoutEffect, useState } from "react";

function rowWidth(links: HTMLElement): number {
  const items = Array.from(links.children);
  const gap = parseFloat(getComputedStyle(links).columnGap) || 0;
  const widths = items.map((item) => item.getBoundingClientRect().width);
  return widths.reduce((sum, width) => sum + width, 0) + gap * items.length;
}

/**
 * True when the links don't fit on one line. Their row width is measured
 * while they're laid out in a row and remembered for when they're not.
 */
export function useCompactNav(
  nav: RefObject<HTMLElement | null>,
  links: RefObject<HTMLElement | null>,
): boolean {
  const [compact, setCompact] = useState(false);
  useLayoutEffect(() => {
    const navElement = nav.current;
    const linksElement = links.current;
    if (navElement === null || linksElement === null) {
      return;
    }
    let needed = 0;
    const check = (): void => {
      if (linksElement.dataset.layout === "row") {
        needed = rowWidth(linksElement);
      }
      setCompact(navElement.clientWidth < needed);
    };
    const observer = new ResizeObserver(check);
    observer.observe(navElement);
    return () => observer.disconnect();
  }, [nav, links]);
  return compact;
}

type Menu = { open: boolean; toggle: () => void; close: () => void };

/** Open only on the page it was opened on, so any navigation closes it. */
export function useMenu(): Menu {
  const href = useRouterState({ select: ({ location }) => location.href });
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === href;
  return {
    open,
    toggle: () => setOpenOn(open ? null : href),
    close: () => setOpenOn(null),
  };
}
