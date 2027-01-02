import { type ReactElement, type ReactNode, useRef } from "react";

import { useWidth } from "../../hooks/index.js";
import { FLIP_WIDTH } from "../../layout/index.js";
import {
  Chart,
  Detail,
  DetailMode,
  type Panel,
  type Selection,
} from "../index.js";
import { useChartScale, usePageScroll, useResizing } from "./hooks.js";
import { useSelection } from "./selection.js";

import "./Timeline.scss";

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

/** The chart: lives down the page, the panel beside it on wide screens or as
 * a sheet on narrow ones. `zoom` indexes ZOOMS. */
export function Timeline({ zoom, children }: TimelineProps): ReactElement {
  const outer = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const wide = isWide(useWidth(outer));
  const { chartWidth, motion, spine } = useChartScale(zoom, scroller);
  const { selection, panel, ...pick } = useSelection(
    wide ? { timeline: outer, scale: motion.value } : null,
  );
  usePageScroll();
  const frame = { scale: motion.value };
  const className = timelineClass({
    resizing: useResizing(chartWidth),
    docked: wide,
  });
  return (
    <div ref={outer} className={className}>
      <div ref={scroller} className="timeline__scroller">
        <Chart spine={spine} frame={frame} pick={pick} />
        <div className="timeline__controls">{children}</div>
      </div>
      <Side selection={selection} wide={wide} panel={panel} />
    </div>
  );
}
