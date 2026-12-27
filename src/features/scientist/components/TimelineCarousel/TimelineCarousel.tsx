import {
  type CSSProperties,
  type ReactElement,
  useCallback,
  useRef,
} from "react";
import {
  type HistoricalImage,
  type LifeEvent,
  type StoryMoment,
} from "@shared";

import { scientistContent } from "../../data/index.js";
import { animateScroll } from "../../hooks/index.js";
import { eventFragments, NoteSheet, RichText, TimelineCard } from "../index.js";

import { dotLook, MAX_DOTS, windowStart } from "./dots.js";
import { useSlideProgress, useSwipePastEnd } from "./hooks.js";
import { useCarouselKeys } from "./keys.js";

import "./TimelineCarousel.scss";

const { timeline: timelineContent } = scientistContent;
const LEAVE_MS = 700;
/** How close to a slide, in slides, the swipe counts as resting on it. */
const SETTLED = 0.02;

type TimelineCarouselProps = {
  events: LifeEvent[];
  moments: StoryMoment[];
  imagesOf: (event: LifeEvent) => HistoricalImage[];
  noteOf: (moment: StoryMoment) => number;
};
type CarouselDotsProps = { count: number; progress: number };

function dotStyle(index: number, count: number, progress: number) {
  const { grow, scale } = dotLook(index, count, progress);
  return { "--dot-grow": grow, scale } as CSSProperties;
}

function CarouselDots({ count, progress }: CarouselDotsProps): ReactElement {
  const windowStyle = {
    "--dots-shown": Math.min(count, MAX_DOTS),
    "--dots-start": windowStart(count, progress),
  } as CSSProperties;
  const dots = Array.from({ length: count }, (_, index) => (
    <span
      key={index}
      className="timeline-carousel__dot"
      style={dotStyle(index, count, progress)}
    />
  ));
  return (
    <div
      className="timeline-carousel__dots"
      style={windowStyle}
      aria-hidden="true"
    >
      <div className="timeline-carousel__dot-row">{dots}</div>
    </div>
  );
}

/** Swipe through the life: each slide is an event card above its moment. */
export function TimelineCarousel(props: TimelineCarouselProps): ReactElement {
  const { events, moments, noteOf } = props;
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const progress = useSlideProgress(track);
  const scrollPast = useCallback(() => {
    const bottom = section.current?.getBoundingClientRect().bottom ?? 0;
    animateScroll(scrollY + bottom, LEAVE_MS);
  }, []);
  useSwipePastEnd(track, scrollPast);
  useCarouselKeys(track, scrollPast);
  const fragments = eventFragments(events);
  const slideClass = (index: number): string =>
    Math.abs(progress - index) < SETTLED
      ? "timeline-carousel__slide timeline-carousel__slide--settled"
      : "timeline-carousel__slide";
  const slides = events.map((event, index) => (
    <li
      key={`${event.year}-${event.title}`}
      id={fragments[index]}
      className={slideClass(index)}
    >
      <p className="timeline-carousel__year">{event.year}</p>
      <TimelineCard event={event} images={props.imagesOf(event)} sheet />
      <p className="timeline-carousel__story">
        <RichText text={moments[index].story} />
        <NoteSheet
          reference={moments[index].reference}
          number={noteOf(moments[index])}
        />
      </p>
    </li>
  ));
  return (
    <section
      ref={section}
      className="timeline-carousel"
      aria-label={timelineContent.label}
    >
      <ol ref={track} className="timeline-carousel__track">
        {slides}
      </ol>
      <CarouselDots count={events.length} progress={progress} />
    </section>
  );
}
