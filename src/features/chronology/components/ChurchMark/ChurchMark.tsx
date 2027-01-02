import type { CSSProperties, ReactElement } from "react";

import type { ChurchEvent } from "@church";
import { hiddenIf } from "@shared";
import {
  boxStyle,
  type Frame,
  type Grouped,
  MARK_INSET,
  MIN_SPAN_PX,
  timeAt,
} from "../../layout/index.js";
import { type Select, type Selection, SelectionKind } from "../index.js";

import "./ChurchMark.scss";

/** Width of a single-year line's hit area, in px. */
const LINE = 17;

/** The chart's frame and its full width across the axis. */
export type Band = { frame: Frame; crossLength: number };

type ChurchMarkProps = { member: Grouped; band: Band; onSelect: Select };

/** Clicking a mark opens its whole group, led by its first milestone. */
const churchSelection = ({ group }: Grouped): Selection => ({
  kind: SelectionKind.Church,
  id: group.map((member) => member.title).join("|"),
  events: group,
});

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
  const across = { cross: MARK_INSET, size: crossLength - 2 * MARK_INSET };
  return boxStyle({ ...box, ...across });
}

/**
 * A church milestone across the whole chart: a line, or a band if it spans
 * years, with a diamond at each end. The first of a group of close
 * milestones shows how many it holds; the others fade out.
 */
export function ChurchMark({
  member,
  band,
  onSelect,
}: ChurchMarkProps): ReactElement {
  const { event, group, merged } = member;
  const kind = event.end === undefined ? "line" : "band";
  const className = [
    "church-mark",
    `church-mark--${kind}`,
    merged ? "church-mark--merged" : "",
  ].join(" ");
  const count = group.length;
  const label = count > 1 ? `${event.title} (+${count - 1})` : event.title;
  const style = markStyle(event, band);
  const hidden = hiddenIf(merged);
  const handleClick = (): void => onSelect(churchSelection(member));
  const showCount = count > 1 && !merged;
  return (
    <button
      type="button"
      className={className}
      style={style}
      aria-label={label}
      {...hidden}
      title={label}
      onClick={handleClick}
    >
      {showCount && <span className="church-mark__count">{count}</span>}
    </button>
  );
}
