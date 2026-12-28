import { type RefObject, useEffect } from "react";

import { Key } from "@shared";

/** Calls `close` on Escape or on a pointer down outside `container`. */
export function useDismiss(
  container: RefObject<HTMLElement | null>,
  open: boolean,
  close: () => void,
): void {
  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointer = (event: PointerEvent): void => {
      if (!container.current?.contains(event.target as Node)) {
        close();
      }
    };
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === Key.Escape) {
        close();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [container, open, close]);
}
