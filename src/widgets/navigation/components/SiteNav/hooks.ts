import { useRouterState } from "@tanstack/react-router";
import { type RefObject, useLayoutEffect, useRef, useState } from "react";

const oneLineStyle = "position:static;width:max-content;grid-auto-flow:column";

/** Measured synchronously, so the one-line layout is never painted. */
function oneLineWidth(links: HTMLElement): number {
  const savedStyle = links.getAttribute("style");
  links.setAttribute("style", oneLineStyle);
  const width = links.getBoundingClientRect().width;
  if (savedStyle === null) links.removeAttribute("style");
  else links.setAttribute("style", savedStyle);
  return width;
}

type CompactNav = {
  nav: RefObject<HTMLElement | null>;
  links: RefObject<HTMLDivElement | null>;
  compact: boolean;
};

/** Compact (mobile first, also on the server) until the links fit. */
export function useCompactNav(): CompactNav {
  const nav = useRef<HTMLElement>(null);
  const links = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(true);
  useLayoutEffect(() => {
    const navElement = nav.current;
    const linksElement = links.current;
    if (navElement === null || linksElement === null) {
      return;
    }
    const check = (): void => {
      setCompact(navElement.clientWidth < oneLineWidth(linksElement));
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(navElement);
    return () => observer.disconnect();
  }, []);
  return { nav, links, compact };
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
