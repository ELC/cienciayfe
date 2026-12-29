import { flushSync } from "react-dom";

/** Renders the update synchronously inside a view transition, if supported. */
export function withViewTransition(update: () => void): void {
  if (!document.startViewTransition) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}
