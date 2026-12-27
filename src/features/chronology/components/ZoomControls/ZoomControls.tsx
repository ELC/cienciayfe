import type { ReactElement } from "react";

import { chronologyContent } from "../../data/index.js";
import { ZOOMS } from "../../layout/index.js";

import "./ZoomControls.scss";

const { page: content } = chronologyContent;

type ZoomControlsProps = { zoom: number; onZoom: (zoom: number) => void };

/** Floating + and − buttons; `zoom` indexes ZOOMS. */
export function ZoomControls({
  zoom,
  onZoom,
}: ZoomControlsProps): ReactElement {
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
