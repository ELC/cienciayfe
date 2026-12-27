import { useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "./motion.js";

export type AnimatedNumber = { value: number; animating: boolean };

const easeInOut = (x: number): number =>
  x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;

/** Tweens towards `target` (ease-in-out); `animating` is true meanwhile. */
export function useAnimatedNumber(
  target: number,
  duration: number,
): AnimatedNumber {
  const [value, setValue] = useState(target);
  const [animating, setAnimating] = useState(false);
  const from = useRef(target);
  useEffect(() => {
    const start = from.current;
    if (start === target || prefersReducedMotion()) {
      from.current = target;
      setValue(target);
      return;
    }
    const began = performance.now();
    let frame = 0;
    setAnimating(true);
    const step = (now: number): void => {
      const progress = Math.min(1, (now - began) / duration);
      from.current = start + (target - start) * easeInOut(progress);
      setValue(from.current);
      if (progress < 1) frame = requestAnimationFrame(step);
      else setAnimating(false);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return { value, animating };
}
