import { Link } from "@tanstack/react-router";
import type { CSSProperties, ReactElement } from "react";

import { useLanguage } from "@i18n";
import { type LifeEvent } from "@shared";

import { type ChronologyContent } from "../../data/index.js";
import { DetailHeader, type LifeSelection, Moments } from "../index.js";
import { type MomentList, useMoments } from "./hooks.js";

import { useChronologyContent } from "../../hooks/index.js";
import "./LifeDetail.scss";

type LifeContent = ChronologyContent["life"];

/** "3 momentos · 1610–1633". */
function momentsLabel(events: LifeEvent[], content: LifeContent): string {
  const years = events.map((event) => event.year);
  const first = Math.min(...years);
  const last = Math.max(...years);
  const word = events.length === 1 ? content.moment : content.moments;
  const span = first === last ? `${first}` : `${first}–${last}`;
  return `${events.length} ${word} · ${span}`;
}

type MomentsLineProps = {
  list: MomentList;
  canExpand: boolean;
  onExpand: () => void;
};

/** How many moments are shown, and the button that loads the rest. */
function MomentsLine({
  list,
  canExpand,
  onExpand,
}: MomentsLineProps): ReactElement {
  const { life: content } = useChronologyContent();
  const allClass = `life-detail__all ${list.expanded ? "life-detail__all--done" : ""}`;
  return (
    <p className="life-detail__sub life-detail__sub--moments">
      {momentsLabel(list.events, content)}
      {canExpand && (
        <button
          type="button"
          className={allClass}
          onClick={onExpand}
          disabled={list.expanded}
        >
          {content.showAll}
        </button>
      )}
    </p>
  );
}

type LifeDetailProps = {
  selection: LifeSelection;
  carousel: boolean;
  onClose: () => void;
};

export function LifeDetail({
  selection,
  carousel,
  onClose,
}: LifeDetailProps): ReactElement {
  const { person, cluster } = selection;
  const { fullStory } = useChronologyContent().life;
  const language = useLanguage();
  const { list, expand } = useMoments(selection);
  const canExpand = person.events.length > cluster.events.length;
  const field = { "--field": `var(--field-${person.field})` } as CSSProperties;
  const portrait = (
    <img className="life-detail__portrait" src={person.portrait} alt="" />
  );
  const params = { lang: language, slug: person.slug };
  return (
    <>
      <DetailHeader media={portrait} onClose={onClose}>
        <div className="life-detail__heading">
          <p className="life-detail__title">
            <Link
              className="life-detail__name"
              to="/$lang/catalog/$slug/"
              params={params}
            >
              {person.name}
            </Link>
          </p>
          <p className="life-detail__sub">
            {person.born}–{person.died}
          </p>
          <MomentsLine list={list} canExpand={canExpand} onExpand={expand} />
        </div>
      </DetailHeader>
      <div className="life-detail__moments" style={field}>
        <Moments list={list} carousel={carousel} onClose={onClose} />
      </div>
      <Link
        className="life-detail__link"
        to="/$lang/catalog/$slug/"
        params={params}
      >
        {fullStory}
      </Link>
    </>
  );
}
