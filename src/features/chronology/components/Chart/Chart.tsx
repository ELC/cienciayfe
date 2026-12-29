import type { ReactElement } from "react";

import {
  END,
  type Frame,
  groupChurch,
  type Grouped,
  type Spine,
  TAIL,
  timeAt,
} from "../../layout/index.js";
import {
  Axis,
  ChurchMark,
  Life,
  type Select,
  type Selection,
  SelectionKind,
} from "../index.js";
import { useChronologyPage } from "../../hooks/index.js";

import "./Chart.scss";

/** Clicking a mark opens its whole group, led by its first milestone. */
const churchSelection = ({ group }: Grouped): Selection => ({
  kind: SelectionKind.Church,
  id: group.map((member) => member.title).join("|"),
  events: group,
});

/** `focus`: slug of the selected life; every other life is dimmed. */
type Pick = { onSelect: Select; focus: string | null };

type ChartProps = { spine: Spine; frame: Frame; pick: Pick };

/** Church bands behind, then the axis, then every life. */
export function Chart({ spine, frame, pick }: ChartProps): ReactElement {
  const { onSelect, focus } = pick;
  const { events: churchEvents } = useChronologyPage();
  const length = timeAt(frame.scale, END) + TAIL;
  const size = { width: spine.crossLength, height: length };
  const band = { frame, crossLength: spine.crossLength };
  const marks = groupChurch(churchEvents, frame.scale).map((member) => (
    <ChurchMark
      key={member.event.title}
      member={member}
      band={band}
      onClick={() => onSelect(churchSelection(member))}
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
      state={{
        onSelect,
        dimmed: focus !== null && focus !== person.slug,
      }}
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
