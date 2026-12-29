import { useEffect } from "react";

import type { Panel } from "./selection.js";

/** Clicks on these keep the panel open (they switch or toggle it). */
const INSIDE = ".detail, .life-dot, .church-mark, .zoom-controls";

/** Closes the panel on a pointer down anywhere outside it. */
export function useOutsideClose(panel: Panel): void {
  const { closing, onClose } = panel;
  useEffect(() => {
    if (closing) return;
    const onPointerDown = (event: PointerEvent): void => {
      if (event.target instanceof Element && event.target.closest(INSIDE))
        return;
      onClose();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [closing, onClose]);
}
