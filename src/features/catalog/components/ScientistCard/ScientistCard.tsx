import type { CSSProperties, ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import {
  fieldLabels,
  fieldColorStyle,
  formatLifespan,
  type Scientist,
} from "@shared";

import { catalogContent } from "../../data/index.js";

import "./ScientistCard.scss";

type ScientistCardProps = { scientist: Scientist };

type CardBackProps = { scientist: Scientist; years: string };

function CardBack({ scientist, years }: CardBackProps): ReactElement {
  return (
    <div className="scientist-card__face scientist-card__face--back">
      <p className="scientist-card__field">
        {fieldLabels[scientist.personal.field]}
      </p>
      <div className="scientist-card__heading">
        <h2 className="scientist-card__name scientist-card__name--title">
          {scientist.personal.name}
        </h2>
        <span className="scientist-card__years">{years}</span>
      </div>
      <hr className="scientist-card__rule" />
      <p className="scientist-card__hook">{scientist.personal.hook}</p>
      <span className="scientist-card__more">{catalogContent.cardMore}</span>
    </div>
  );
}

export function ScientistCard({ scientist }: ScientistCardProps): ReactElement {
  const unverifiedClass = scientist.editorial.verified
    ? ""
    : " scientist-card--unverified";
  const cardClass = `scientist-card${unverifiedClass}`;
  const cardStyle = {
    ...fieldColorStyle(scientist.personal.field),
    viewTransitionName: `scientist-${scientist.slug}`,
    viewTransitionClass: "scientist-card",
  } as CSSProperties;
  const years = formatLifespan(scientist);

  return (
    <Link
      to="/catalogo/$slug/"
      params={{ slug: scientist.slug }}
      className={cardClass}
      style={cardStyle}
    >
      <div className="scientist-card__inner">
        <div className="scientist-card__face">
          <img
            className="scientist-card__art"
            src={scientist.personal.portrait.src}
            alt={scientist.personal.portrait.alt}
          />
          <div className="scientist-card__caption">
            <h2 className="scientist-card__name">{scientist.personal.name}</h2>
            <span className="scientist-card__years">{years}</span>
          </div>
        </div>
        <CardBack scientist={scientist} years={years} />
      </div>
    </Link>
  );
}
