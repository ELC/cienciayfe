import { type RefObject, useEffect } from "react";

import { Key } from "@shared";

const WHEEL_PX = 30;
const COOLDOWN_MS = 800;

export function atLastSlide(track: HTMLElement): boolean {
  return track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
}

function inView(track: HTMLElement): boolean {
  const rect = track.getBoundingClientRect();
  return rect.top < innerHeight / 2 && rect.bottom > innerHeight / 2;
}

function stepOf(event: KeyboardEvent): number {
  const blocked =
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    document.querySelector("dialog[open]") !== null;
  if (blocked) {
    return 0;
  }
  return event.key === Key.ArrowRight
    ? 1
    : event.key === Key.ArrowLeft
      ? -1
      : 0;
}

/**
 * Left and right arrows step one slide; past the last one, or on a sideways
 * wheel there, `onPastEnd` moves on.
 */
export function useCarouselKeys(
  track: RefObject<HTMLElement | null>,
  onPastEnd: () => void,
): void {
  useEffect(() => {
    const element = track.current;
    if (element === null) {
      return;
    }
    let lastLeave = 0;
    const leave = (): void => {
      if (performance.now() - lastLeave > COOLDOWN_MS) {
        lastLeave = performance.now();
        onPastEnd();
      }
    };
    const onKey = (event: KeyboardEvent): void => {
      const step = stepOf(event);
      if (step === 0 || !inView(element)) {
        return;
      }
      event.preventDefault();
      if (step > 0 && atLastSlide(element)) {
        leave();
        return;
      }
      const left = step * element.clientWidth;
      element.scrollBy({ left, behavior: "smooth" });
    };
    const onWheel = (event: WheelEvent): void => {
      if (event.deltaX > WHEEL_PX && atLastSlide(element)) {
        leave();
      }
    };
    addEventListener("keydown", onKey);
    element.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      removeEventListener("keydown", onKey);
      element.removeEventListener("wheel", onWheel);
    };
  }, [track, onPastEnd]);
}
