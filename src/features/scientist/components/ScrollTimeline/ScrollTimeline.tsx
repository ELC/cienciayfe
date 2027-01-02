import { type CSSProperties, type ReactElement, useRef } from "react";
import type { HistoricalImage, LifeEvent } from "@scientist";

import { eventFragments, TimelineCard } from "../index.js";

import { useGlide, useRestingIndex } from "./hooks.js";

import { useScientistPage } from "../../hooks/index.js";
import "./ScrollTimeline.scss";

type ScrollTimelineProps = {
  events: LifeEvent[];
  imagesOf: (event: LifeEvent) => HistoricalImage[];
};

/** Row `--i` centers when the story is `--i / (--n - 1)` scrolled. */
function rowStyle(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}

type TimelineRowProps = {
  event: LifeEvent;
  index: number;
  fragment: string;
  resting: boolean;
  images: HistoricalImage[];
};

function TimelineRow(props: TimelineRowProps): ReactElement {
  const { event, index, resting } = props;
  const base = `scroll-timeline__row scroll-timeline__row--${event.kind}`;
  const className = resting ? `${base} scroll-timeline__row--resting` : base;
  const restingFlag = resting ? "" : undefined;
  const style = rowStyle(index);
  return (
    <li
      id={props.fragment}
      className={className}
      data-timeline-index={index}
      data-timeline-resting={restingFlag}
      style={style}
    >
      <span className="scroll-timeline__mark">{event.year}</span>
      <TimelineCard event={event} images={props.images} />
    </li>
  );
}

/** Pinned carousel: the centered event is in focus, its neighbours fade. */
export function ScrollTimeline({
  events,
  imagesOf,
}: ScrollTimelineProps): ReactElement {
  const {
    text: { timeline: timelineContent },
  } = useScientistPage();
  const glide = useGlide(events.length);
  const timeline = useRef<HTMLElement>(null);
  const resting = useRestingIndex(timeline, events.length);
  const fragments = eventFragments(events);
  const isResting = (index: number): boolean => index === resting;
  const rows = events.map((event, index) => (
    <TimelineRow
      key={fragments[index]}
      event={event}
      index={index}
      fragment={fragments[index]}
      resting={isResting(index)}
      images={imagesOf(event)}
    />
  ));
  return (
    <aside
      ref={timeline}
      className="scroll-timeline"
      aria-label={timelineContent.label}
      style={glide.countStyle}
      data-timeline-count={events.length}
    >
      <style>{glide.css}</style>
      <div className="scroll-timeline__window">
        <ol className="scroll-timeline__track" style={glide.trackStyle}>
          {rows}
        </ol>
      </div>
    </aside>
  );
}
