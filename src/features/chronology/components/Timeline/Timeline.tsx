import { type ReactElement, useRef } from "react";

import {
  useAnimatedNumber,
  useViewportHeight,
  useWidth,
} from "../../hooks/index.js";
import {
  DEFAULT_ZOOM,
  FIT_RATIO,
  FLIP_WIDTH,
  PACK_SCALE,
  ZOOMS,
} from "../../layout/index.js";
import { Chart, Detail, DetailMode } from "../index.js";
import {
  usePageScroll,
  useSelection,
  useSpine,
  useZoomAnchor,
} from "./hooks.js";

import "./Timeline.scss";

const ZOOM_MS = 450;

type TimelineProps = { zoom: number };

/**
 * A horizontal spine that fills the viewport and scrolls sideways, flipping
 * to a vertical one on narrow screens. `zoom` indexes ZOOMS.
 */
export function Timeline({ zoom }: TimelineProps): ReactElement {
  const outer = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const width = useWidth(outer);
  const height = useViewportHeight();
  const horizontal = width >= FLIP_WIDTH;
  const target = ZOOMS[zoom] ?? ZOOMS[DEFAULT_ZOOM] ?? 1;
  const motion = useAnimatedNumber(target, ZOOM_MS);
  const spine = useSpine(
    { horizontal, width, fit: height * FIT_RATIO },
    Math.min(target, PACK_SCALE),
  );
  const { selection, select, panel } = useSelection();
  usePageScroll(horizontal);
  useZoomAnchor(scroller, horizontal, motion);
  const frame = { horizontal, scale: motion.value };
  const orientation = horizontal ? "horizontal" : "vertical";
  const mode = horizontal ? DetailMode.Drawer : DetailMode.Sheet;
  return (
    <div
      ref={outer}
      className={`timeline timeline--${orientation}`}
      style={horizontal ? { height } : undefined}
    >
      <div ref={scroller} className="timeline__scroller">
        <Chart spine={spine} frame={frame} onSelect={select} />
      </div>
      {selection && (
        <Detail
          key={selection.id}
          selection={selection}
          mode={mode}
          panel={panel}
        />
      )}
    </div>
  );
}
