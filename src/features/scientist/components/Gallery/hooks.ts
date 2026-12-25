import { useEffect } from "react";

import type { HistoricalImage } from "../../data/index.js";

/** Loads on mount, so the gallery opens with the pictures ready. */
export function usePreloadedImages(images: HistoricalImage[]): void {
  useEffect(() => {
    for (const image of images) {
      new Image().src = image.src;
    }
  }, [images]);
}
