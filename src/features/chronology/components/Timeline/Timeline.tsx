import { type ReactElement, type ReactNode, useRef } from "react";

import {
  useAnimatedNumber,
  useViewportHeight,
  useWidth,
} from "../../hooks/index.js";
import {
  DEFAULT_ZOOM,
  END,
  PAD,
  START,
  TAIL,
  FIT_RATIO,
  FLIP_WIDTH,
  PACK_SCALE,
  ZOOMS,
} from "../../layout/index.js";
import {
  Chart,
  Detail,
  DetailMode,
  type Panel,
  type Selection,
} from "../index.js";
import {
  usePageScroll,
  useResizing,
  useSpine,
  useZoomAnchor,
} from "./hooks.js";
import { useSelection } from "./selection.js";

import "./Timeline.scss";

/** Matches --duration-slow, so zooming keeps pace with the other motion. */
const ZOOM_MS = 300;

/** `children` are the zoom controls, floated over the chart. */
type TimelineProps = { zoom: number; children: ReactNode };

type Moving = { resizing: boolean; docked: boolean };

/** `docked`: the panel sits beside the chart instead of over it. */
function timelineClass(moving: Moving): string {
  const glide = moving.resizing ? "timeline--resizing" : "";
  const docked = moving.docked ? "timeline--docked" : "";
  return `timeline ${glide} ${docked}`;
}

/** Wide screens dock the panel as a column; narrow ones use a sheet. */
const isWide = (width: number): boolean => width >= FLIP_WIDTH;

type SideProps = { selection: Selection | null; wide: boolean; panel: Panel };

/** The selection's panel; on wide screens its column stays reserved, empty,
 * while none is selected. */
function Side({ selection, wide, panel }: SideProps): ReactElement | null {
  if (!selection) return null;
  const mode = wide ? DetailMode.Drawer : DetailMode.Sheet;
  return (
    <Detail
      key={selection.id}
      selection={selection}
      mode={mode}
      panel={panel}
    />
  );
}

/** The zoom's scale, never so small the chart is shorter than the screen. */
function scaleFor(zoom: number, height: number): number {
  const zoomed = ZOOMS[zoom] ?? ZOOMS[DEFAULT_ZOOM] ?? 1;
  const room = height * FIT_RATIO - PAD - TAIL;
  return Math.max(zoomed, room / (END - START));
}

/** The chart: lives down the page, the panel beside it on wide screens or as
 * a sheet on narrow ones. `zoom` indexes ZOOMS. */
export function Timeline({ zoom, children }: TimelineProps): ReactElement {
  const outer = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const width = useWidth(outer);
  const chartWidth = useWidth(scroller);
  const height = useViewportHeight();
  const target = scaleFor(zoom, height);
  const motion = useAnimatedNumber(target, ZOOM_MS);
  const spine = useSpine(chartWidth, Math.min(target, PACK_SCALE));
  const { selection, panel, ...pick } = useSelection(
    isWide(width) ? { timeline: outer, scale: motion.value } : null,
  );
  usePageScroll();
  useZoomAnchor(scroller, motion);
  const frame = { scale: motion.value };
  const className = timelineClass({
    resizing: useResizing(chartWidth),
    docked: isWide(width),
  });
  return (
    <div ref={outer} className={className}>
      <div ref={scroller} className="timeline__scroller">
        <Chart
          spine={spine}
          frame={frame}
          pick={{ onSelect: pick.select, focus: pick.focus }}
        />
        <div className="timeline__controls">{children}</div>
      </div>
      <Side selection={selection} wide={isWide(width)} panel={panel} />
    </div>
  );
}
