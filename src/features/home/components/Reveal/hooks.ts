import { type RefObject, useEffect, useRef, useState } from "react";

const STEP_MS = 1600;
const VISIBLE_SHARE_TO_START = 0.5;

type StepByStep = { ref: RefObject<HTMLElement | null>; shownCount: number };

/**
 * Shows `count` parts one more at a time, once the element is on screen.
 */
export function useStepByStep(count: number): StepByStep {
  const ref = useRef<HTMLElement | null>(null);
  const [onScreen, setOnScreen] = useState(false);
  const [shownCount, setShownCount] = useState(1);

  useEffect(() => {
    const element = ref.current;
    if (!element || onScreen) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry?.isIntersecting ?? false),
      { threshold: VISIBLE_SHARE_TO_START },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [onScreen]);

  useEffect(() => {
    if (!onScreen || shownCount >= count) return;
    const timer = setTimeout(() => setShownCount((n) => n + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [onScreen, shownCount, count]);

  return { ref, shownCount: onScreen ? shownCount : 0 };
}
