import { flushSync } from "react-dom";

/** Renders the update synchronously inside a view transition, if supported. */
export function withViewTransition(update: () => void): void {
  if (!document.startViewTransition) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}

/**
 * Scrolls smoothly to the top first: otherwise a shorter grid clamps the
 * scroll mid-transition and the page jumps.
 */
export function scrollToTop(): Promise<void> {
  if (window.scrollY === 0) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const done = (): void => {
      window.removeEventListener("scrollend", done);
      clearTimeout(fallback);
      resolve();
    };
    const fallback = setTimeout(done, 600);
    window.addEventListener("scrollend", done);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
