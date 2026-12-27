import {
  type RefObject,
  type TouchEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import type { MomentList } from "../index.js";

/** Pixels of swipe past the first or last moment that close the sheet. */
const SWIPE_CLOSE = 60;

type Track = RefObject<HTMLUListElement | null>;

type SwipeStart = { x: number; atStart: boolean; atEnd: boolean };

export type SwipeHandlers = {
  onTouchStart: (event: TouchEvent<HTMLUListElement>) => void;
  onTouchEnd: (event: TouchEvent<HTMLUListElement>) => void;
};

export type Slide = { slide: number; onScroll: () => void };

/** Swiping on past the first or last slide closes the sheet. */
export function useSwipeClose(onClose: () => void): SwipeHandlers {
  const start = useRef<SwipeStart | null>(null);
  const onTouchStart = (event: TouchEvent<HTMLUListElement>): void => {
    const list = event.currentTarget;
    start.current = {
      x: event.touches[0]?.clientX ?? 0,
      atStart: list.scrollLeft <= 1,
      atEnd: list.scrollLeft >= list.scrollWidth - list.clientWidth - 1,
    };
  };
  const onTouchEnd = (event: TouchEvent<HTMLUListElement>): void => {
    const from = start.current;
    const x = event.changedTouches[0]?.clientX;
    if (!from || x === undefined) return;
    const dx = x - from.x;
    if ((dx > SWIPE_CLOSE && from.atStart) || (dx < -SWIPE_CLOSE && from.atEnd))
      onClose();
  };
  return { onTouchStart, onTouchEnd };
}

/** The carousel slide in view. */
export function useSlide(track: Track): Slide {
  const [slide, setSlide] = useState(0);
  const onScroll = (): void => {
    const list = track.current;
    if (list) setSlide(Math.round(list.scrollLeft / list.clientWidth));
  };
  return { slide, onScroll };
}

/**
 * When the list expands, keeps the clicked circle's first moment in view:
 * the carousel jumps to its slide, the drawer scrolls so it doesn't move.
 */
export function useKeepFocus(
  track: Track,
  list: MomentList,
  carousel: boolean,
): void {
  const anchorTop = useRef(0);
  const { expanded, focus } = list;
  useLayoutEffect(() => {
    const element = track.current;
    if (!element) return;
    if (!expanded) {
      const first = element.firstElementChild;
      anchorTop.current = first instanceof HTMLElement ? first.offsetTop : 0;
      return;
    }
    if (carousel) {
      const left = focus * element.clientWidth;
      element.scrollTo({ left, behavior: "instant" });
      return;
    }
    const item = element.children[focus];
    const panel = element.closest(".detail");
    if (item instanceof HTMLElement && panel)
      panel.scrollTop += item.offsetTop - anchorTop.current;
  }, [track, expanded, focus, carousel]);
}
