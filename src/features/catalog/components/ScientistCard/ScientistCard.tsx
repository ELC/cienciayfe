import type { ReactElement } from "react";
import { Link } from "react-router-dom";

import { scientistPath } from "../../paths.js";
import { fieldLabels, formatLifespan, type Scientist } from "../../scientist.js";
import "./ScientistCard.scss";

export function ScientistCard({ scientist }: { scientist: Scientist }): ReactElement {
  const unverifiedClass = scientist.verified ? "" : " scientist-card--unverified";
  const cardClass = `scientist-card scientist-card--${scientist.field}${unverifiedClass}`;
  const years = formatLifespan(scientist);
  return (
    <Link to={scientistPath(scientist.slug)} className={cardClass}>
      <div className="scientist-card__inner">
        <div className="scientist-card__face">
          <img
            className="scientist-card__art"
            src={scientist.portrait.src}
            alt={scientist.portrait.alt}
          />
          <div className="scientist-card__caption">
            <h2 className="scientist-card__name">{scientist.name}</h2>
            <span className="scientist-card__years">{years}</span>
          </div>
        </div>
        <div className="scientist-card__face scientist-card__face--back">
          <p className="scientist-card__field">{fieldLabels[scientist.field]}</p>
          <div className="scientist-card__heading">
            <h2 className="scientist-card__name scientist-card__name--title">
              {scientist.name}
            </h2>
            <span className="scientist-card__years">{years}</span>
          </div>
          <hr className="scientist-card__rule" />
          <p className="scientist-card__hook">{scientist.hook}</p>
          <span className="scientist-card__more">Conocer su historia →</span>
        </div>
      </div>
    </Link>
  );
}
