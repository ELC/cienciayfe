import {
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { animateScroll } from "../../hooks/index.js";
import { atLastSlide, useCarouselKeys } from "./keys.js";

/** Slides scrolled so far, fractional mid-swipe (1.5 is halfway to 2). */
export function useSlideProgress(track: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const element = track.current;
    if (element === null) {
      return;
    }
    let frame = 0;
    const measure = (): void => {
      const width = Math.max(element.clientWidth, 1);
      setProgress(element.scrollLeft / width);
    };
    const onScroll = (): void => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    element.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("scroll", onScroll);
    };
  }, [track]);
  return progress;
}

const SWIPE_PX = 40;

/** A leftward swipe on the last slide calls `onPastEnd`. */
export function useSwipePastEnd(
  track: RefObject<HTMLElement | null>,
  onPastEnd: () => void,
): void {
  useEffect(() => {
    const element = track.current;
    if (element === null) {
      return;
    }
    let start: Touch | null = null;
    const onStart = (event: TouchEvent): void => {
      start = atLastSlide(element) ? event.touches[0] : null;
    };
    const onEnd = (event: TouchEvent): void => {
      const end = event.changedTouches[0];
      if (start === null || end === undefined) {
        return;
      }
      const dx = end.clientX - start.clientX;
      const dy = end.clientY - start.clientY;
      if (dx < -SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
        onPastEnd();
      }
    };
    element.addEventListener("touchstart", onStart, { passive: true });
    element.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      element.removeEventListener("touchstart", onStart);
      element.removeEventListener("touchend", onEnd);
    };
  }, [track, onPastEnd]);
}

const LEAVE_MS = 700;

type CarouselTrack = {
  section: RefObject<HTMLElement | null>;
  track: RefObject<HTMLOListElement | null>;
  progress: number;
};

/** Swiping or pressing on past the last slide scrolls the page past the
 * carousel. */
export function useCarouselTrack(): CarouselTrack {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const progress = useSlideProgress(track);
  const scrollPast = useCallback(() => {
    const bottom = section.current?.getBoundingClientRect().bottom ?? 0;
    animateScroll(scrollY + bottom, LEAVE_MS);
  }, []);
  useSwipePastEnd(track, scrollPast);
  useCarouselKeys(track, scrollPast);
  return { section, track, progress };
}
