import type { CSSProperties, ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@i18n";
import {
  fieldColorStyle,
  formatLifespan,
  type ScientistSummary,
} from "@scientist";

import { useCatalogPage } from "../../hooks/index.js";
import { useTapToFlip } from "./hooks.js";
import "./ScientistCard.scss";

/** `dimmed`: shown faded, for a scientist the search doesn't match. */
type ScientistCardProps = { scientist: ScientistSummary; dimmed?: boolean };

type CardBackProps = { scientist: ScientistSummary; years: string };

function CardBack({ scientist, years }: CardBackProps): ReactElement {
  const { text, fields } = useCatalogPage();
  const field = fields[scientist.personal.field];
  const { cardMore } = text;
  return (
    <div className="scientist-card__face scientist-card__face--back">
      <p className="scientist-card__field">{field}</p>
      <div className="scientist-card__heading">
        <h2 className="scientist-card__name scientist-card__name--title">
          {scientist.personal.name}
        </h2>
        <span className="scientist-card__years">{years}</span>
      </div>
      <hr className="scientist-card__rule" />
      <p className="scientist-card__hook">{scientist.personal.hook}</p>
      <span className="scientist-card__more">{cardMore}</span>
    </div>
  );
}

export function ScientistCard({
  scientist,
  dimmed = false,
}: ScientistCardProps): ReactElement {
  const language = useLanguage();
  const unverifiedClass = scientist.editorial.verified
    ? ""
    : " scientist-card--unverified";
  const { ref, flipModifiers, onClick } = useTapToFlip();
  const dimmedClass = dimmed ? " scientist-card--dimmed" : "";
  const cardClass = `scientist-card${unverifiedClass}${dimmedClass}${flipModifiers}`;
  const cardStyle = {
    ...fieldColorStyle(scientist.personal.field),
    viewTransitionName: `scientist-${scientist.slug}`,
    viewTransitionClass: "scientist-card",
  } as CSSProperties;
  const years = formatLifespan(scientist);
  const params = { lang: language, slug: scientist.slug };

  return (
    <Link
      to="/$lang/catalog/$slug/"
      params={params}
      className={cardClass}
      style={cardStyle}
      ref={ref}
      onClick={onClick}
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
