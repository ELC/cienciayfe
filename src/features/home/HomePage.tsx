import type { ReactElement } from "react";
import { Link } from "react-router-dom";

import { ABOUT_PATH } from "../about/index.js";
import { CATALOG_PATH, FeaturedScientists } from "../catalog/index.js";
import { homeContent } from "./data/index.js";

import "./HomePage.scss";

const { hero, intro, featured, closing } = homeContent;

export function HomePage(): ReactElement {
  return (
    <div className="home-page">
      <section className="home-page__hero">
        <p className="page__kicker">{hero.kicker}</p>
        <h1 className="home-page__title">{hero.title}</h1>
        <p className="home-page__tagline">{hero.tagline}</p>
        <Link to={`/${CATALOG_PATH}`} className="home-page__cta">
          {hero.cta}
        </Link>
        <span className="home-page__scroll-hint" aria-hidden="true">
          {hero.scrollHint} ↓
        </span>
      </section>

      <section className="home-page__section">
        <h2 className="home-page__heading">{intro.title}</h2>
        <p className="home-page__text">{intro.text}</p>
        <Link to={`/${ABOUT_PATH}`}>{intro.link}</Link>
      </section>

      <section className="home-page__section home-page__section--wide">
        <h2 className="home-page__heading">{featured.title}</h2>
        <FeaturedScientists />
        <Link to={`/${CATALOG_PATH}`}>{featured.link}</Link>
      </section>

      <section className="home-page__section home-page__section--closing">
        <h2 className="home-page__heading">{closing.title}</h2>
        <p className="home-page__text">{closing.text}</p>
        <Link to={`/${CATALOG_PATH}`} className="home-page__cta">
          {closing.cta}
        </Link>
      </section>
    </div>
  );
}
