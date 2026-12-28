import { type ReactElement, useRef } from "react";

import { type LifeEvent, LifeEventKind } from "@scientist";

import {
  Moment,
  MomentDots,
  type MomentList,
  MomentTone,
  Story,
} from "../index.js";
import { useChronologyPage } from "../../hooks/index.js";
import { useKeepFocus, useSlide, useSwipeClose } from "./hooks.js";

import "./Moments.scss";

type ItemProps = { event: LifeEvent; added: boolean };

function Item({ event, added }: ItemProps): ReactElement {
  const {
    labels: { kinds },
  } = useChronologyPage();
  const heading = {
    kicker: `${event.year} · ${kinds[event.kind]}`,
    title: event.title,
    place: `📍 ${event.place}`,
  };
  const tone =
    event.kind === LifeEventKind.Faith ? MomentTone.Accent : MomentTone.Field;
  return (
    <li className="moments__item">
      <Moment heading={heading} look={{ tone, added }}>
        <Story text={event.story} />
      </Moment>
    </li>
  );
}

const keyOf = (event: LifeEvent): string =>
  `${event.year}-${event.kind}-${event.title}`;

type MomentsProps = {
  list: MomentList;
  carousel: boolean;
  onClose: () => void;
};

/**
 * The moments as a vertical list, or a swipeable carousel. The carousel
 * reserves the height of the tallest moment (a hidden copy of all of them),
 * so loading more doesn't resize the sheet.
 */
export function Moments({
  list,
  carousel,
  onClose,
}: MomentsProps): ReactElement {
  const track = useRef<HTMLUListElement>(null);
  const { slide, onScroll } = useSlide(track);
  const swipe = useSwipeClose(onClose);
  useKeepFocus(track, list, carousel);
  const mode = carousel ? "carousel" : "list";
  const handlers = carousel ? { ...swipe, onScroll } : {};
  return (
    <>
      <div className={`moments moments--${mode}`}>
        <ul ref={track} className="moments__list" {...handlers}>
          {list.events.map((event) => (
            <Item
              key={keyOf(event)}
              event={event}
              added={list.isAdded(event)}
            />
          ))}
        </ul>
        {carousel && (
          <ul className="moments__sizer" aria-hidden="true">
            {list.all.map((event) => (
              <Item key={keyOf(event)} event={event} added={false} />
            ))}
          </ul>
        )}
      </div>
      {carousel && <MomentDots list={list} slide={slide} />}
    </>
  );
}
