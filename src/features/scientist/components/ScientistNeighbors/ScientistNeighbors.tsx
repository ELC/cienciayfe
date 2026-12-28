import { Link } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { useLanguage } from "@i18n";
import {
  fieldColorStyle,
  formatLifespan,
  type ScientistSummary,
} from "@scientist";

import { useScientistPage } from "../../hooks/index.js";
import "./ScientistNeighbors.scss";

type NeighborLinkProps = { scientist: ScientistSummary; direction: string };

function NeighborLink({
  scientist,
  direction,
}: NeighborLinkProps): ReactElement {
  const language = useLanguage();
  return (
    <Link
      to="/$lang/catalog/$slug/"
      params={{ lang: language, slug: scientist.slug }}
      className="scientist-neighbors__link"
      style={fieldColorStyle(scientist.personal.field)}
    >
      <img
        className="scientist-neighbors__portrait"
        src={scientist.personal.portrait.src}
        alt={scientist.personal.portrait.alt}
      />
      <span className="scientist-neighbors__direction">{direction}</span>
      <span className="scientist-neighbors__heading">
        <span className="scientist-neighbors__name">
          {scientist.personal.name}
        </span>
        <span className="scientist-neighbors__lifespan">
          {formatLifespan(scientist)}
        </span>
      </span>
      <span className="scientist-neighbors__hook">
        {scientist.personal.hook}
      </span>
    </Link>
  );
}

export function ScientistNeighbors(): ReactElement {
  const { text, neighbors: around } = useScientistPage();
  const { neighbors } = text;
  const { previous, next } = around;
  return (
    <nav className="scientist-neighbors" aria-labelledby="other-scientists">
      <h2 className="scientist-neighbors__title" id="other-scientists">
        {neighbors.title}
      </h2>
      <div className="scientist-neighbors__links">
        <NeighborLink scientist={previous} direction={neighbors.previous} />
        <NeighborLink scientist={next} direction={neighbors.next} />
      </div>
    </nav>
  );
}
