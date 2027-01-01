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

export function RevealPeople({
  scientists,
  shown,
  withFacts,
}: RevealPeopleProps): ReactElement {
  const lang = useLanguage();
  const people = scientists.map((scientist, index) => {
    const { slug, personal } = scientist;
    const style = {
      ...fieldColorStyle(personal.field),
      "--index": index,
    } as CSSProperties;
    const fact = withFacts ? (
      <span className="reveal-people__about">
        <strong className="reveal-people__name">{personal.name}</strong>
        <span className="reveal-people__fact">{personal.riddle}</span>
      </span>
    ) : null;
    return (
      <li key={slug} className="reveal-people__person" style={style}>
        <Link
          className="reveal-people__link"
          to="/$lang/catalog/$slug/"
          params={{ lang, slug }}
          title={personal.name}
        >
          <img
            className="reveal-people__portrait"
            src={personal.portrait.src}
            alt={personal.name}
          />
          {fact}
        </Link>
      </li>
    );
  });
  const listClass = [
    "reveal-people",
    shown && "reveal-people--shown",
    withFacts && "reveal-people--with-facts",
  ]
    .filter(Boolean)
    .join(" ");

  return <ul className={listClass}>{people}</ul>;
}
