import type { CSSProperties, ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@i18n";
import { fieldColorStyle, type ScientistSummary } from "@scientist";

import "./RevealPeople.scss";

type RevealPeopleProps = {
  scientists: ScientistSummary[];
  shown: boolean;
  withFacts: boolean;
};

type RevealPersonProps = {
  scientist: ScientistSummary;
  /** Position in the list, staggering the entrance. */
  index: number;
  withFacts: boolean;
};

type PersonFactProps = { scientist: ScientistSummary; withFacts: boolean };

function PersonFact({
  scientist,
  withFacts,
}: PersonFactProps): ReactElement | null {
  if (!withFacts) return null;
  const { personal } = scientist;
  return (
    <span className="reveal-people__about">
      <strong className="reveal-people__name">{personal.name}</strong>
      <span className="reveal-people__fact">{personal.riddle}</span>
    </span>
  );
}

function RevealPerson({
  scientist,
  index,
  withFacts,
}: RevealPersonProps): ReactElement {
  const lang = useLanguage();
  const { slug, personal } = scientist;
  const style = {
    ...fieldColorStyle(personal.field),
    "--index": index,
  } as CSSProperties;
  const params = { lang, slug };
  return (
    <li className="reveal-people__person" style={style}>
      <Link
        className="reveal-people__link"
        to="/$lang/catalog/$slug/"
        params={params}
        title={personal.name}
      >
        <img
          className="reveal-people__portrait"
          src={personal.portrait.src}
          alt={personal.name}
        />
        <PersonFact scientist={scientist} withFacts={withFacts} />
      </Link>
    </li>
  );
}

export function RevealPeople({
  scientists,
  shown,
  withFacts,
}: RevealPeopleProps): ReactElement {
  const people = scientists.map((scientist, index) => (
    <RevealPerson
      key={scientist.slug}
      scientist={scientist}
      index={index}
      withFacts={withFacts}
    />
  ));
  const listClass = [
    "reveal-people",
    shown && "reveal-people--shown",
    withFacts && "reveal-people--with-facts",
  ]
    .filter(Boolean)
    .join(" ");

  return <ul className={listClass}>{people}</ul>;
}
