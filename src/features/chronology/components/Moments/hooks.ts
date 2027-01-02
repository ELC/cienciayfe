import {
  type RefObject,
  type TouchEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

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

/** Opens the carousel at the clicked circle's moment: jumps to its slide. */
export function useOpenAtSlide(
  track: Track,
  focus: number,
  carousel: boolean,
): void {
  useLayoutEffect(() => {
    const element = track.current;
    if (!element || !carousel) return;
    const left = focus * element.clientWidth;
    element.scrollTo({ left, behavior: "instant" });
  }, [track, focus, carousel]);
}

type MomentsTrack = {
  track: Track;
  slide: number;
  handlers: Partial<SwipeHandlers & Slide>;
};

type TrackOptions = { focus: number; carousel: boolean; onClose: () => void };

export function useMomentsTrack(options: TrackOptions): MomentsTrack {
  const { focus, carousel, onClose } = options;
  const track = useRef<HTMLUListElement>(null);
  const { slide, onScroll } = useSlide(track);
  const swipe = useSwipeClose(onClose);
  useOpenAtSlide(track, focus, carousel);
  const handlers = carousel ? { ...swipe, onScroll } : {};
  return { track, slide, handlers };
}
