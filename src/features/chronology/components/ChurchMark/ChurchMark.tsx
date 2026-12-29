import type { CSSProperties, ReactElement } from "react";

import type { ChurchEvent } from "@church";
import {
  boxStyle,
  type Frame,
  type Grouped,
  MARK_INSET,
  MIN_SPAN_PX,
  timeAt,
} from "../../layout/index.js";

import "./ChurchMark.scss";

/** Width of a single-year line's hit area, in px. */
const LINE = 17;

/** The chart's frame and its full width across the axis. */
export type Band = { frame: Frame; crossLength: number };

type ChurchMarkProps = { member: Grouped; band: Band; onClick: () => void };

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
  onClick,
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
  return (
    <button
      type="button"
      className={className}
      style={markStyle(event, band)}
      aria-label={label}
      aria-hidden={merged || undefined}
      tabIndex={merged ? -1 : undefined}
      title={label}
      onClick={onClick}
    >
      {count > 1 && !merged && (
        <span className="church-mark__count">{count}</span>
      )}
    </button>
  );
}
