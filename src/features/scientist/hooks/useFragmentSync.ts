import { useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

const timelineSelector = "[data-timeline-count]";
const restingSelector = "[data-timeline-resting]";
const sectionSelector = "[data-fragment]";
const SETTLE_MS = 150;

/** The page scroll where the pinned `timeline` rests on `row`. */
function restingTop(timeline: HTMLElement, row: HTMLElement): number {
  const rect = timeline.getBoundingClientRect();
  const last = Math.max(Number(timeline.dataset.timelineCount) - 1, 1);
  const share = Number(row.dataset.timelineIndex) / last;
  return rect.top + scrollY + (rect.height - innerHeight) * share;
}

/** A timeline row scrolls to where the pinned track rests on it. */
function scrollToFragment(id: string): void {
  const target = id === "" ? null : document.getElementById(id);
  const timeline = target?.closest<HTMLElement>(timelineSelector);
  if (target === null || target === undefined) {
    return;
  }
  if (timeline === null || timeline === undefined) {
    target.scrollIntoView();
    return;
  }
  scrollTo({ top: restingTop(timeline, target) });
}

function lastSectionScrolledPast(): string {
  const sections = Array.from(document.querySelectorAll(sectionSelector));
  const current = sections.find(
    (section) => section.id === decodeURIComponent(location.hash.slice(1)),
  );
  const atBottom =
    scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  // Short final sections never reach the top: keep the one on screen.
  if (
    atBottom &&
    current !== undefined &&
    current.getBoundingClientRect().top < innerHeight
  ) {
    return current.id;
  }
  const passed = sections.filter(
    (section) => section.getBoundingClientRect().top <= 1,
  );
  return passed.at(-1)?.id ?? "";
}

/** Resting timeline row, else last section scrolled past, else none. */
function visibleFragment(): string {
  const timeline = document.querySelector<HTMLElement>(timelineSelector);
  const rect = timeline?.getBoundingClientRect();
  if (rect === undefined || rect.top > 0) {
    return "";
  }
  if (rect.bottom >= innerHeight) {
    return (
      timeline?.querySelector(restingSelector)?.id ?? location.hash.slice(1)
    );
  }
  return lastSectionScrolledPast();
}

type Navigate = ReturnType<typeof useNavigate>;

/** Through the router, so it stays in sync, with its scrolling off. */
function syncFragment(navigate: Navigate): void {
  const id = visibleFragment();
  if (id === decodeURIComponent(location.hash.slice(1))) {
    return;
  }
  void navigate({
    to: "./",
    hash: id,
    replace: true,
    resetScroll: false,
    hashScrollIntoView: false,
  });
}

/** The fragment follows what's in view; a URL with one scrolls to it. */
export function useFragmentSync(): void {
  const navigate = useNavigate();
  useEffect(() => {
    let settle = 0;
    const jump = (): void =>
      scrollToFragment(decodeURIComponent(location.hash.slice(1)));
    const onScroll = (): void => {
      clearTimeout(settle);
      settle = setTimeout(() => syncFragment(navigate), SETTLE_MS);
    };
    const opening = setTimeout(jump, 50);
    addEventListener("hashchange", jump);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(opening);
      clearTimeout(settle);
      removeEventListener("hashchange", jump);
      removeEventListener("scroll", onScroll);
    };
  }, [navigate]);
}
