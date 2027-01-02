export const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Distance-based duration bounds for `glideTo`, in ms. */
const GLIDE_MIN_MS = 600;
const GLIDE_MAX_MS = 1100;
const GLIDE_MS_PER_PX = 1.2;

/** User input that takes the scroll back from a glide. */
const interrupts = ["wheel", "touchstart", "keydown"] as const;

/** Slow start, gentle middle, slow stop: 0 to 1 over `progress` 0 to 1. */
const easeSine = (progress: number): number =>
  0.5 - Math.cos(Math.PI * progress) / 2;

/** Where a glide starts, how far it goes and for how long, in ms. */
type Glide = { from: number; distance: number; duration: number };

function glideFrom(top: number): Glide {
  const from = window.scrollY;
  const distance = top - from;
  const duration = Math.min(
    GLIDE_MAX_MS,
    Math.max(GLIDE_MIN_MS, Math.abs(distance) * GLIDE_MS_PER_PX),
  );
  return { from, distance, duration };
}

/** Scrolls the page to `top` unhurriedly, giving way if the user scrolls. */
export function glideTo(top: number): void {
  const glide = glideFrom(top);
  if (prefersReducedMotion() || glide.distance === 0) {
    window.scrollTo({ top, behavior: "instant" });
    return;
  }
  const began = performance.now();
  let frame = 0;
  const stop = (): void => {
    cancelAnimationFrame(frame);
    interrupts.forEach((name) => window.removeEventListener(name, stop));
  };
  const step = (now: number): void => {
    const progress = Math.min(1, (now - began) / glide.duration);
    const at = glide.from + glide.distance * easeSine(progress);
    window.scrollTo({ top: at, behavior: "instant" });
    if (progress < 1) frame = requestAnimationFrame(step);
    else stop();
  };
  interrupts.forEach((name) =>
    window.addEventListener(name, stop, { passive: true }),
  );
  frame = requestAnimationFrame(step);
}
