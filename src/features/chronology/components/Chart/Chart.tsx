import type { ReactElement } from "react";

import {
  END,
  type Frame,
  groupChurch,
  type Spine,
  TAIL,
  timeAt,
} from "../../layout/index.js";
import { Axis, ChurchMark, Life, type Select } from "../index.js";
import { useChronologyPage } from "../../hooks/index.js";

import "./Chart.scss";

/** `focus`: slug of the selected life; every other life is dimmed. */
type Pick = { select: Select; focus: string | null };

type ChartProps = { spine: Spine; frame: Frame; pick: Pick };

type PlacedLifeProps = {
  person: Spine["placed"][number];
  chart: ChartProps;
};

function PlacedLife({ person, chart }: PlacedLifeProps): ReactElement {
  const { spine, frame, pick } = chart;
  const cross = spine.laneCross(person.lane);
  const track = { frame, cross, laneSize: spine.laneSize };
  const dimmed = pick.focus !== null && pick.focus !== person.slug;
  const state = { onSelect: pick.select, dimmed };
  return <Life person={person} track={track} state={state} />;
}

/** Church bands behind, then the axis, then every life. */
export function Chart(chart: ChartProps): ReactElement {
  const { spine, frame, pick } = chart;
  const { events: churchEvents } = useChronologyPage();
  const length = timeAt(frame.scale, END) + TAIL;
  const size = { width: spine.crossLength, height: length };
  const band = { frame, crossLength: spine.crossLength };
  const axisPlace = { cross: spine.axisCross, length };
  const marks = groupChurch(churchEvents, frame.scale).map((member) => (
    <ChurchMark
      key={member.event.title}
      member={member}
      band={band}
      onSelect={pick.select}
    />
  ));
  const lives = spine.placed.map((person) => (
    <PlacedLife key={person.slug} person={person} chart={chart} />
  ));
  return (
    <div className="chart" style={size}>
      {marks}
      <Axis frame={frame} place={axisPlace} />
      {lives}
    </div>
  );
}
