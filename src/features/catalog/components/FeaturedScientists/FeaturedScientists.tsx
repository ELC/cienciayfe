import type { ReactElement } from "react";
import { Link } from "react-router-dom";

import { scientists } from "../../data/index.js";
import { scientistPath } from "../../paths.js";
import { fieldLabels, formatLifespan, type Scientist } from "../../scientist.js";

import "./FeaturedScientists.scss";

const featured = scientists.filter((s) => s.featured);

function Exhibit({ scientist }: { scientist: Scientist }): ReactElement {
  const unverifiedClass = scientist.verified ? "" : " featured-scientists__exhibit--unverified";
  const exhibitClass = `featured-scientists__exhibit featured-scientists__exhibit--${scientist.field}${unverifiedClass}`;
  const meta = `${formatLifespan(scientist)} · ${fieldLabels[scientist.field]}`;

  return (
    <article className={exhibitClass}>
      <img
        className="featured-scientists__painting"
        src={scientist.portrait.src}
        alt={scientist.portrait.alt}
      />
      <div className="featured-scientists__placard">
        <h3 className="featured-scientists__name">{scientist.name}</h3>
        <p className="featured-scientists__meta">{meta}</p>
        <p className="featured-scientists__hook">«{scientist.hook}»</p>
        <Link to={scientistPath(scientist.slug)} className="featured-scientists__more">
          Conocer su historia →
        </Link>
      </div>
    </article>
  );
}

export function FeaturedScientists(): ReactElement {
  const exhibits = featured.map((s) => <Exhibit key={s.slug} scientist={s} />);

  return <div className="featured-scientists">{exhibits}</div>;
}
