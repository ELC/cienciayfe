export type Easing = (progress: number) => number;

export function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
}

/**
 * Gentler start than the cubic curve, so a key press shows motion right away.
 */
export function easeInOutSine(progress: number): number {
  return (1 - Math.cos(Math.PI * progress)) / 2;
}

/** Native smooth scrolling can't set a duration. Returns a cancel function. */
export function animateScroll(
  top: number,
  duration: number,
  easing: Easing = easeInOut,
): () => void {
  const from = scrollY;
  const start = performance.now();
  let frame = 0;
  const step = (now: number): void => {
    const progress = Math.min(Math.max(now - start, 0) / duration, 1);
    scrollTo({
      top: from + (top - from) * easing(progress),
      behavior: "instant",
    });
    if (progress < 1) {
      frame = requestAnimationFrame(step);
    }
  };
  step(start + 16);
  return () => cancelAnimationFrame(frame);
}
