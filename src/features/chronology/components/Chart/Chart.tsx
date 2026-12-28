import type { ReactElement } from "react";

import { END, type Frame, type Spine, timeAt } from "../../layout/index.js";
import {
  Axis,
  ChurchMark,
  Life,
  type Select,
  SelectionKind,
} from "../index.js";
import { useChronologyPage } from "../../hooks/index.js";

import "./Chart.scss";

/** Room after END on the time axis, in px. */
const TAIL = 20;

type ChartProps = { spine: Spine; frame: Frame; onSelect: Select };

/** Church bands behind, then the axis, then every life. */
export function Chart({ spine, frame, onSelect }: ChartProps): ReactElement {
  const { events: churchEvents } = useChronologyPage();
  const length = timeAt(frame.scale, END) + TAIL;
  const size = frame.horizontal
    ? { width: length, height: spine.crossLength }
    : { width: spine.crossLength, height: length };
  const band = { frame, crossLength: spine.crossLength };
  const marks = churchEvents.map((event) => (
    <ChurchMark
      key={event.title}
      event={event}
      band={band}
      onClick={() =>
        onSelect({ kind: SelectionKind.Church, id: event.title, event })
      }
    />
  ));
  const lives = spine.placed.map((person) => (
    <Life
      key={person.slug}
      person={person}
      track={{
        frame,
        cross: spine.laneCross(person.lane),
        laneSize: spine.laneSize,
      }}
      onSelect={onSelect}
    />
  ));
  return (
    <div className="chart" style={size}>
      {marks}
      <Axis frame={frame} place={{ cross: spine.axisCross, length }} />
      {lives}
    </div>
  );
}
