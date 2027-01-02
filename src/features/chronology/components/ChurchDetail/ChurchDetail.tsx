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
  const look = { tone: MomentTone.Accent, within: true };
  const sourceUrl = citeUrl(event.source);
  return (
    <Moment heading={heading} look={look}>
      <p className="church-detail__note">
        {event.summary}{" "}
        <a
          className="church-detail__source"
          href={sourceUrl}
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

type PagedListProps = { events: ChurchEvent[] };

function PagedList({ events }: PagedListProps): ReactElement {
  const body = useRef<HTMLDivElement>(null);
  const pages = usePages(events, 0, body);
  const items = pages.items.map((event) => (
    <Item key={event.title} event={event} />
  ));
  return (
    <>
      <div
        ref={body}
        key={pages.start}
        className="church-detail__list church-detail__list--paged"
      >
        {items}
      </div>
      <Pager pages={pages} />
    </>
  );
}

function ChurchList({
  events,
  paged,
  onClose,
}: ChurchDetailProps): ReactElement {
  if (paged) return <PagedList events={events} />;
  const carousel = carouselOf(events);
  return <Moments list={carousel} carousel onClose={onClose} />;
}

/** The milestones of one mark: a single one, or a group of close ones. */
export function ChurchDetail(props: ChurchDetailProps): ReactElement {
  const { text } = useChronologyPage();
  const emblem = <span className="church-detail__emblem" aria-hidden="true" />;
  return (
    <>
      <DetailHeader media={emblem} onClose={props.onClose}>
        <p className="church-detail__title">{text.church.title}</p>
      </DetailHeader>
      <ChurchList {...props} />
    </>
  );
}
