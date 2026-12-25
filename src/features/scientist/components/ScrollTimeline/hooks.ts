import {
  type CSSProperties,
  type RefObject,
  useEffect,
  useMemo,
  useState,
} from "react";

/** Of each event's scroll slice, the share spent resting on it. */
export const RESTING_SHARE = 0.6;

/** Null while gliding; mirrors the CSS glide over the story's range. */
export function useRestingIndex(
  timeline: RefObject<HTMLElement | null>,
  count: number,
): number | null {
  const [resting, setResting] = useState<number | null>(null);
  useEffect(() => {
    let frame = 0;
    const measure = (): void => {
      const rect = timeline.current?.getBoundingClientRect();
      if (rect === undefined) {
        return;
      }
      const progress = Math.min(
        Math.max(-rect.top / Math.max(rect.height - innerHeight, 1), 0),
        1,
      );
      const position = progress * Math.max(count - 1, 1);
      const nearest = Math.round(position);
      setResting(
        Math.abs(position - nearest) <= RESTING_SHARE / 2 ? nearest : null,
      );
    };
    const onScroll = (): void => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
    };
  }, [timeline, count]);
  return resting;
}

/** Holds the track on each event (`--slot` apart) for `RESTING_SHARE`. */
function glideKeyframes(name: string, count: number): string {
  const last = Math.max(count - 1, 1);
  const half = RESTING_SHARE / 2 / last;
  const stops = Array.from({ length: count }, (_, index) => {
    const center = index / last;
    const offset = `calc(${index} * var(--slot) * -1)`;
    const from = Math.max(center - half, 0) * 100;
    const to = Math.min(center + half, 1) * 100;
    const selectors = [
      ...new Set([`${from.toFixed(2)}%`, `${to.toFixed(2)}%`]),
    ].join(", ");
    return `${selectors} { translate: 0 ${offset}; }`;
  });
  return `@keyframes ${name} { ${stops.join(" ")} }`;
}

type Glide = {
  css: string;
  countStyle: CSSProperties;
  trackStyle: CSSProperties;
};

export function useGlide(count: number): Glide {
  return useMemo(() => {
    const name = `scroll-timeline-glide-${count}`;
    return {
      css: glideKeyframes(name, count),
      countStyle: { "--n": Math.max(count, 2) } as CSSProperties,
      trackStyle: { animationName: name },
    };
  }, [count]);
}
