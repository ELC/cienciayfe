import { useEffect } from "react";

import { Key } from "@shared";

import { animateScroll, easeInOutSine } from "./animateScroll.js";

const SLIDE_MS = 1100;
const nextKeys = new Set<string>([Key.ArrowDown, Key.ArrowRight]);
const previousKeys = new Set<string>([Key.ArrowUp, Key.ArrowLeft]);

type Track = { top: number; range: number; last: number };

/** Null when the timeline isn't filling the screen. */
function pinnedTrack(): Track | null {
  const timeline = document.querySelector<HTMLElement>("[data-timeline-count]");
  if (timeline === null) {
    return null;
  }
  const rect = timeline.getBoundingClientRect();
  if (rect.top > 1 || rect.bottom < innerHeight - 1) {
    return null;
  }
  return {
    top: rect.top + scrollY,
    range: rect.height - innerHeight,
    last: Math.max(Number(timeline.dataset.timelineCount) - 1, 1),
  };
}

/** The slide the page is scrolled to, the nearest one mid-swipe. */
const currentSlide = (track: Track): number =>
  Math.round(((scrollY - track.top) / track.range) * track.last);

const slideTop = (track: Track, index: number): number =>
  track.top + (track.range * index) / track.last;

function stepOf(event: KeyboardEvent): number {
  const typing =
    event.target instanceof HTMLElement && event.target.isContentEditable;
  const blocked =
    typing ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    document.querySelector("dialog[open]") !== null;
  if (blocked) {
    return 0;
  }
  return nextKeys.has(event.key) ? 1 : previousKeys.has(event.key) ? -1 : 0;
}

/** Arrow keys move the timeline one card at a time, like a slide show. */
export function useTimelineKeys(): void {
  useEffect(() => {
    let target: number | null = null;
    let cancel = (): void => {};
    const slideTo = (track: Track, next: number): void => {
      target = next;
      cancel();
      cancel = animateScroll(slideTop(track, next), SLIDE_MS, easeInOutSine);
      setTimeout(() => {
        if (target === next) {
          target = null;
        }
      }, SLIDE_MS);
    };
    const onKey = (event: KeyboardEvent): void => {
      const step = stepOf(event);
      const track = step === 0 ? null : pinnedTrack();
      if (track === null) {
        return;
      }
      const next = (target ?? currentSlide(track)) + step;
      if (next < 0 || next > track.last) {
        target = null;
        return;
      }
      event.preventDefault();
      slideTo(track, next);
    };
    addEventListener("keydown", onKey);
    return () => {
      cancel();
      removeEventListener("keydown", onKey);
    };
  }, []);
}
