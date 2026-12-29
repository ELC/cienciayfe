import { Link } from "@tanstack/react-router";
import { type CSSProperties, type ReactElement, useRef } from "react";

import { useLanguage } from "@i18n";
import type { LifeEvent } from "@scientist";

import {
  DetailHeader,
  LifeHeading,
  LifeMoment,
  type LifeSelection,
  type MomentSource,
  Moments,
  Pager,
  usePages,
} from "../index.js";
import { type MomentList, useMoments } from "./hooks.js";

import { useChronologyPage } from "../../hooks/index.js";
import "./LifeDetail.scss";

const keyOf = (event: LifeEvent): string =>
  `${event.year}-${event.kind}-${event.title}`;

/** The cards of `events`, numbering their sources among the life's. */
function sourceOf(
  list: MomentList,
  events: LifeEvent[],
  focus: number,
): MomentSource<LifeEvent> {
  const render = (event: LifeEvent): ReactElement => (
    <LifeMoment event={event} references={list.references} />
  );
  return { items: events, focus, render, keyOf };
}

type LifeDetailProps = {
  selection: LifeSelection;
  carousel: boolean;
  onClose: () => void;
};

/**
 * A whole life, opened at the circle that was clicked: a swipeable carousel
 * in the sheet, pages of a few cards in the side panel.
 */
export function LifeDetail(props: LifeDetailProps): ReactElement {
  const { selection, carousel, onClose } = props;
  const { person } = selection;
  const { text } = useChronologyPage();
  const language = useLanguage();
  const list = useMoments(selection);
  const body = useRef<HTMLDivElement>(null);
  const pages = usePages(list.events, list.focus, body);
  const field = { "--field": `var(--field-${person.field})` } as CSSProperties;
  const portrait = (
    <img className="life-detail__portrait" src={person.portrait} alt="" />
  );
  const params = { lang: language, slug: person.slug };
  const shown = carousel
    ? sourceOf(list, list.events, list.focus)
    : sourceOf(list, pages.items, 0);
  const paged = carousel ? "" : "life-detail__moments--paged";
  const story = (
    <Link
      className="life-detail__link"
      to="/$lang/catalog/$slug/"
      params={params}
    >
      {text.life.fullStory}
    </Link>
  );
  return (
    <>
      <DetailHeader media={portrait} onClose={onClose}>
        <LifeHeading selection={selection} />
      </DetailHeader>
      <div
        ref={body}
        key={carousel ? 0 : pages.start}
        className={`life-detail__moments ${paged}`}
        style={field}
      >
        <Moments list={shown} carousel={carousel} onClose={onClose} />
      </div>
      {!carousel && <Pager pages={pages} closing={story} />}
    </>
  );
}
