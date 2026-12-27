import type { CSSProperties, ReactElement } from "react";

import { boxStyle, type Frame, timeAt, tickYears } from "../../layout/index.js";

import "./Axis.scss";

/** Room across the axis for a year label, in px. */
const LABEL = 36;

export type AxisPlace = { cross: number; length: number };

type AxisProps = { frame: Frame; place: AxisPlace };

function tickStyle(frame: Frame, cross: number, year: number): CSSProperties {
  const time = timeAt(frame.scale, year);
  const across = cross - LABEL / 2;
  return frame.horizontal
    ? { left: time, top: across }
    : { top: time, left: across, width: LABEL };
}

/** The central line and its year labels. */
export function Axis({ frame, place }: AxisProps): ReactElement {
  const tickClass = `axis__tick ${frame.horizontal ? "axis__tick--horizontal" : ""}`;
  const line = boxStyle(
    { time: 0, cross: place.cross - 1, length: place.length, size: 2 },
    frame.horizontal,
  );
  const ticks = tickYears(frame.scale).map((year) => (
    <span
      key={year}
      className={tickClass}
      style={tickStyle(frame, place.cross, year)}
    >
      {year}
    </span>
  ));
  return (
    <>
      <div className="axis__line" style={line} />
      {ticks}
    </>
  );
}
