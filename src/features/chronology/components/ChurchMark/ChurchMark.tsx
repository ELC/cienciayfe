import type { CSSProperties, ReactElement } from "react";

import type { ChurchEvent } from "@church";
import {
  boxStyle,
  type Frame,
  MIN_SPAN_PX,
  timeAt,
} from "../../layout/index.js";

import "./ChurchMark.scss";

/** Width of a single-year line's hit area, in px. */
const LINE = 17;

/** The chart's frame and its full width across the axis. */
export type Band = { frame: Frame; crossLength: number };

type ChurchMarkProps = {
  event: ChurchEvent;
  band: Band;
  onClick: () => void;
};

function markStyle(event: ChurchEvent, band: Band): CSSProperties {
  const { frame, crossLength } = band;
  const time = timeAt(frame.scale, event.start);
  const box =
    event.end === undefined
      ? { time: time - LINE / 2, length: LINE }
      : {
          time,
          length: Math.max(
            MIN_SPAN_PX,
            (event.end - event.start) * frame.scale,
          ),
        };
  return boxStyle({ ...box, cross: 0, size: crossLength }, frame.horizontal);
}

/** A church milestone across the whole chart: a line, or a band if it spans
 * years, with a diamond at each end. */
export function ChurchMark({
  event,
  band,
  onClick,
}: ChurchMarkProps): ReactElement {
  const kind = event.end === undefined ? "line" : "band";
  const className = [
    "church-mark",
    `church-mark--${kind}`,
    band.frame.horizontal ? "church-mark--horizontal" : "",
  ].join(" ");
  return (
    <button
      type="button"
      className={className}
      style={markStyle(event, band)}
      aria-label={event.title}
      title={event.title}
      onClick={onClick}
    />
  );
}
