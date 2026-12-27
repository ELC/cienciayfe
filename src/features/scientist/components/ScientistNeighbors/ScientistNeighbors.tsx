import { Link } from "@tanstack/react-router";
import type { ReactElement } from "react";

import {
  fieldColorStyle,
  formatLifespan,
  type Scientist,
  scientists,
} from "@shared";

import { scientistContent } from "../../data/index.js";

import "./ScientistNeighbors.scss";

const { neighbors } = scientistContent;

type ScientistNeighborsProps = { scientist: Scientist };
type NeighborLinkProps = { scientist: Scientist; direction: string };

function NeighborLink({
  scientist,
  direction,
}: NeighborLinkProps): ReactElement {
  return (
    <Link
      to="/catalogo/$slug/"
      params={{ slug: scientist.slug }}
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

export function ScientistNeighbors({
  scientist,
}: ScientistNeighborsProps): ReactElement {
  const { previous, next } = scientists.neighbors(scientist);
  return (
    <nav className="scientist-neighbors" aria-labelledby="otros-cientificos">
      <h2 className="scientist-neighbors__title" id="otros-cientificos">
        {neighbors.title}
      </h2>
      <div className="scientist-neighbors__links">
        <NeighborLink scientist={previous} direction={neighbors.previous} />
        <NeighborLink scientist={next} direction={neighbors.next} />
      </div>
    </nav>
  );
}
