import { type ReactElement, useRef } from "react";

import type { ChurchEvent } from "@church";

import {
  DetailHeader,
  Moment,
  type MomentSource,
  Moments,
  MomentTone,
  Pager,
  usePages,
} from "../index.js";

import { useChronologyPage } from "../../hooks/index.js";
import "./ChurchDetail.scss";

type ItemProps = { event: ChurchEvent };

function Item({ event }: ItemProps): ReactElement {
  const { text, labels, citeUrl } = useChronologyPage();
  const content = text.church;
  const years =
    event.end === undefined ? `${event.start}` : `${event.start}–${event.end}`;
  const churches = event.denominations.map(
    (name) => labels.denominations[name],
  );
  const heading = {
    kicker: `${years} · ${content.kind}`,
    title: event.title,
    place: `⛪ ${churches.join(", ")}`,
  };
  return (
    <Moment heading={heading} look={{ tone: MomentTone.Accent, within: true }}>
      <p className="church-detail__note">
        {event.summary}{" "}
        <a
          className="church-detail__source"
          href={citeUrl(event.source)}
          target="_blank"
          rel="noreferrer"
        >
          {content.source}
        </a>
      </p>
    </Moment>
  );
}

const keyOf = (event: ChurchEvent): string => event.title;

const renderItem = (event: ChurchEvent): ReactElement => <Item event={event} />;

/** The sheet swipes through the milestones, one card each. */
const carouselOf = (events: ChurchEvent[]): MomentSource<ChurchEvent> => ({
  items: events,
  focus: 0,
  render: renderItem,
  keyOf,
});

type ChurchDetailProps = {
  events: ChurchEvent[];
  /** Pages of a few cards that never scroll (the side panel). */
  paged: boolean;
  onClose: () => void;
};

/** The milestones of one mark: a single one, or a group of close ones. */
export function ChurchDetail(props: ChurchDetailProps): ReactElement {
  const { events, paged, onClose } = props;
  const { text } = useChronologyPage();
  const body = useRef<HTMLDivElement>(null);
  const pages = usePages(events, 0, body);
  const emblem = <span className="church-detail__emblem" aria-hidden="true" />;
  const list = paged ? (
    <>
      <div
        ref={body}
        key={pages.start}
        className="church-detail__list church-detail__list--paged"
      >
        {pages.items.map((event) => (
          <Item key={keyOf(event)} event={event} />
        ))}
      </div>
      <Pager pages={pages} />
    </>
  ) : (
    <Moments list={carouselOf(events)} carousel onClose={onClose} />
  );
  return (
    <>
      <DetailHeader media={emblem} onClose={onClose}>
        <p className="church-detail__title">{text.church.title}</p>
      </DetailHeader>
      {list}
    </>
  );
}
