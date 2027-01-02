import {
  type RefObject,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  type AnimatedNumber,
  useAnimatedNumber,
  useChronologyPage,
  useViewportHeight,
  useWidth,
} from "../../hooks/index.js";
import {
  DEFAULT_ZOOM,
  END,
  FIT_RATIO,
  PACK_SCALE,
  PAD,
  type Spine,
  START,
  TAIL,
  timeAt,
  verticalSpine,
  ZOOMS,
} from "../../layout/index.js";

/** Share of the viewport height where the chart is read. */
const READING_LINE = 0.35;

/** Quiet time after the last width change before lives glide again. */
const RESIZE_SETTLE_MS = 150;

/** Hides the page scrollbar while the timeline is shown. */
export function usePageScroll(): void {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("timeline-page");
    return () => root.classList.remove("timeline-page");
  }, []);
}

/** True while the width changes, so lives follow the axis without gliding. */
export function useResizing(width: number): boolean {
  const [resizing, setResizing] = useState(false);
  const previous = useRef(width);
  useLayoutEffect(() => {
    if (previous.current === width) return;
    previous.current = width;
    setResizing(true);
    const timer = setTimeout(() => setResizing(false), RESIZE_SETTLE_MS);
    return () => clearTimeout(timer);
  }, [width]);
  return resizing;
}

/** Lanes are packed for `packScale`; see PACK_SCALE. */
export function useSpine(width: number, packScale: number): Spine {
  const { people: lives } = useChronologyPage();
  return useMemo(
    () => verticalSpine(lives, packScale, width),
    [lives, width, packScale],
  );
}

/** Offset along the time axis currently at the reading line, in px. */
function readingOffset(element: HTMLElement): number {
  return (
    window.innerHeight * READING_LINE - element.getBoundingClientRect().top
  );
}

/** The page scroll after moving by `delta`, never above the chart's top (the
 * page's heading would show) or past the end of its column. */
function withinTimeline(element: HTMLElement, delta: number): number {
  const box = element.getBoundingClientRect();
  const first = window.scrollY + box.top;
  const last = Math.max(first, first + box.height - window.innerHeight);
  return Math.min(Math.max(window.scrollY + delta, first), last);
}

/** Keeps the year at the reading line in place while zooming. */
export function useZoomAnchor(
  scroller: RefObject<HTMLElement | null>,
  zoom: AnimatedNumber,
): void {
  const { value: scale, animating } = zoom;
  const anchor = useRef<number | null>(null);
  const previous = useRef(scale);
  useEffect(() => {
    const element = scroller.current;
    if (!element || animating) return;
    const update = (): void => {
      anchor.current = START + (readingOffset(element) - PAD) / scale;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [scroller, scale, animating]);
  useLayoutEffect(() => {
    const element = scroller.current;
    if (previous.current === scale || !element || anchor.current === null)
      return;
    previous.current = scale;
    const delta = timeAt(scale, anchor.current) - readingOffset(element);
    window.scrollTo({ top: withinTimeline(element, delta) });
  }, [scroller, scale]);
}

/** Matches --duration-slow, so zooming keeps pace with the other motion. */
const ZOOM_MS = 300;

/** The zoom's scale, never so small the chart is shorter than the screen. */
function scaleFor(zoomIndex: number, height: number): number {
  const zoomed = ZOOMS[zoomIndex] ?? ZOOMS[DEFAULT_ZOOM] ?? 1;
  const room = height * FIT_RATIO - PAD - TAIL;
  return Math.max(zoomed, room / (END - START));
}

type ChartScale = { chartWidth: number; motion: AnimatedNumber; spine: Spine };

export function useChartScale(
  zoomIndex: number,
  scroller: RefObject<HTMLElement | null>,
): ChartScale {
  const chartWidth = useWidth(scroller);
  const target = scaleFor(zoomIndex, useViewportHeight());
  const motion = useAnimatedNumber(target, ZOOM_MS);
  const spine = useSpine(chartWidth, Math.min(target, PACK_SCALE));
  useZoomAnchor(scroller, motion);
  return { motion, spine, chartWidth };
}
