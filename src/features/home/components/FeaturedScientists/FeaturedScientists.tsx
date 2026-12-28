import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@i18n";
import {
  fieldColorStyle,
  formatLifespanAndField,
  type ScientistSummary,
} from "@scientist";

import { useFeatured, useHomeContent } from "../../hooks/index.js";
import "./FeaturedScientists.scss";

type ExhibitProps = { scientist: ScientistSummary };

function Exhibit({ scientist }: ExhibitProps): ReactElement {
  const unverifiedClass = scientist.editorial.verified
    ? ""
    : " featured-scientists__exhibit--unverified";
  const exhibitClass = `featured-scientists__exhibit${unverifiedClass}`;
  const language = useLanguage();
  const content = useHomeContent();
  const meta = formatLifespanAndField(scientist, useFeatured().fields);

  return (
    <article
      className={exhibitClass}
      style={fieldColorStyle(scientist.personal.field)}
    >
      <img
        className="featured-scientists__painting"
        src={scientist.personal.portrait.src}
        alt={scientist.personal.portrait.alt}
      />
      <div className="featured-scientists__placard">
        <h3 className="featured-scientists__name">{scientist.personal.name}</h3>
        <p className="featured-scientists__meta">{meta}</p>
        <p className="featured-scientists__hook">«{scientist.personal.hook}»</p>
        <Link
          to="/$lang/catalog/$slug/"
          params={{ lang: language, slug: scientist.slug }}
          className="featured-scientists__more"
        >
          {content.featured.more}
        </Link>
      </div>
    </article>
  );
}

export function FeaturedScientists(): ReactElement {
  const { scientists } = useFeatured();
  const exhibits = scientists.map((s) => (
    <Exhibit key={s.slug} scientist={s} />
  ));

  return <div className="featured-scientists">{exhibits}</div>;
}
