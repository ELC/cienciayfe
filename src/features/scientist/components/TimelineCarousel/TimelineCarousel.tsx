import type { ReactElement } from "react";
import type { HistoricalImage, LifeEvent, StoryMoment } from "@scientist";

import { useScientistPage } from "../../hooks/index.js";
import {
  CarouselDots,
  eventFragments,
  NoteSheet,
  RichText,
  TimelineCard,
} from "../index.js";

import { useCarouselTrack } from "./hooks.js";

import "./TimelineCarousel.scss";
/** How close to a slide, in slides, the swipe counts as resting on it. */
const SETTLED = 0.02;

type TimelineCarouselProps = {
  events: LifeEvent[];
  moments: StoryMoment[];
  imagesOf: (event: LifeEvent) => HistoricalImage[];
  noteOf: (moment: StoryMoment) => number;
};

type SlideProps = {
  id: string;
  className: string;
  event: LifeEvent;
  moment: StoryMoment;
  source: Pick<TimelineCarouselProps, "imagesOf" | "noteOf">;
};

function CarouselSlide({
  id,
  className,
  event,
  moment,
  source,
}: SlideProps): ReactElement {
  const images = source.imagesOf(event);
  const number = source.noteOf(moment);
  return (
    <li id={id} className={className}>
      <p className="timeline-carousel__year">{event.year}</p>
      <TimelineCard event={event} images={images} sheet />
      <p className="timeline-carousel__story">
        <RichText text={moment.story} />
        <NoteSheet reference={moment.reference} number={number} />
      </p>
    </li>
  );
}

/** Swipe through the life: each slide is an event card above its moment. */
export function TimelineCarousel(props: TimelineCarouselProps): ReactElement {
  const { events, moments, noteOf } = props;
  const {
    text: { timeline },
  } = useScientistPage();
  const { section, track, progress } = useCarouselTrack();
  const fragments = eventFragments(events);
  const slideClass = (index: number): string =>
    Math.abs(progress - index) < SETTLED
      ? "timeline-carousel__slide timeline-carousel__slide--settled"
      : "timeline-carousel__slide";
  const source = { imagesOf: props.imagesOf, noteOf };
  const slides = events.map((event, index) => (
    <CarouselSlide
      key={fragments[index]}
      id={fragments[index]}
      className={slideClass(index)}
      event={event}
      moment={moments[index]}
      source={source}
    />
  ));
  return (
    <section
      ref={section}
      className="timeline-carousel"
      aria-label={timeline.label}
    >
      <ol ref={track} className="timeline-carousel__track">
        {slides}
      </ol>
      <CarouselDots count={events.length} progress={progress} />
    </section>
  );
}
