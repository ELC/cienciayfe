import type { ReactElement } from "react";

import { ZOOMS } from "../../layout/index.js";

import { useChronologyPage } from "../../hooks/index.js";
import "./ZoomControls.scss";

type ZoomControlsProps = { zoom: number; onZoom: (zoom: number) => void };

/** Floating + and − buttons; `zoom` indexes ZOOMS. */
export function ZoomControls({
  zoom,
  onZoom,
}: ZoomControlsProps): ReactElement {
  const {
    text: { page: content },
  } = useChronologyPage();
  const zoomIn = (): void => onZoom(Math.min(ZOOMS.length - 1, zoom + 1));
  const zoomOut = (): void => onZoom(Math.max(0, zoom - 1));
  return (
    <div className="zoom-controls">
      <button
        type="button"
        className="zoom-controls__button"
        onClick={zoomIn}
        aria-label={content.zoomIn}
      >
        +
      </button>
      <button
        type="button"
        className="zoom-controls__button"
        onClick={zoomOut}
        aria-label={content.zoomOut}
      >
        −
      </button>
    </div>
  );
}
