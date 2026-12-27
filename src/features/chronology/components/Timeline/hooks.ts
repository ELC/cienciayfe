import {
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useLocalized } from "@i18n";

import { people } from "../../data/index.js";
import {
  type AnimatedNumber,
  prefersReducedMotion,
} from "../../hooks/index.js";
import {
  horizontalSpine,
  PAD,
  type Spine,
  START,
  timeAt,
  verticalSpine,
} from "../../layout/index.js";
import type { Panel, Select, Selection } from "../index.js";

/** Share of the viewport height where the vertical chart is read. */
const READING_LINE = 0.35;

export type SpineInput = { horizontal: boolean; width: number; fit: number };

export type SelectionState = {
  selection: Selection | null;
  select: Select;
  panel: Panel;
};

/** Hides the page scrollbar and, when horizontal, snaps to the chart. */
export function usePageScroll(snap: boolean): void {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("timeline-page");
    if (snap) {
      root.style.scrollSnapType = "y mandatory";
      document.body.style.scrollSnapAlign = "start";
    }
    return () => {
      root.classList.remove("timeline-page");
      root.style.scrollSnapType = "";
      document.body.style.scrollSnapAlign = "";
    };
  }, [snap]);
}

/** Lanes are packed for `packScale`; see PACK_SCALE. */
export function useSpine(input: SpineInput, packScale: number): Spine {
  const { horizontal, width, fit } = input;
  const lives = useLocalized(people);
  return useMemo(
    () =>
      horizontal
        ? horizontalSpine(lives, packScale, fit)
        : verticalSpine(lives, packScale, width),
    [lives, horizontal, width, fit, packScale],
  );
}

export function useSelection(): SelectionState {
  const [selection, setSelection] = useState<Selection | null>(null);
  const [closing, setClosing] = useState(false);
  const onClose = useCallback((): void => {
    if (prefersReducedMotion()) setSelection(null);
    else setClosing(true);
  }, []);
  const onClosed = useCallback((): void => {
    setClosing(false);
    setSelection(null);
  }, []);
  const select = (next: Selection): void => {
    if (selection?.id === next.id && !closing) {
      onClose();
      return;
    }
    setClosing(false);
    setSelection(next);
  };
  return { selection, select, panel: { closing, onClose, onClosed } };
}

/** Offset along the time axis currently at the reading line, in px. */
function readingOffset(element: HTMLElement, horizontal: boolean): number {
  return horizontal
    ? element.scrollLeft + element.clientWidth / 2
    : window.innerHeight * READING_LINE - element.getBoundingClientRect().top;
}

/** Keeps the year at the reading line in place while zooming. */
export function useZoomAnchor(
  scroller: RefObject<HTMLElement | null>,
  horizontal: boolean,
  zoom: AnimatedNumber,
): void {
  const { value: scale, animating } = zoom;
  const anchor = useRef<number | null>(null);
  const previous = useRef(scale);
  useEffect(() => {
    const element = scroller.current;
    if (!element || animating) return;
    const update = (): void => {
      anchor.current =
        START + (readingOffset(element, horizontal) - PAD) / scale;
    };
    update();
    const target = horizontal ? element : window;
    target.addEventListener("scroll", update, { passive: true });
    return () => target.removeEventListener("scroll", update);
  }, [scroller, horizontal, scale, animating]);
  useLayoutEffect(() => {
    const element = scroller.current;
    if (previous.current === scale || !element || anchor.current === null)
      return;
    previous.current = scale;
    const delta =
      timeAt(scale, anchor.current) - readingOffset(element, horizontal);
    if (horizontal) element.scrollBy({ left: delta });
    else window.scrollBy({ top: delta });
  }, [scroller, horizontal, scale]);
}
