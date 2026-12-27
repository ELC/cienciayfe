import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { homeContent } from "../../data/index.js";

import "./HeroSection.scss";

const { hero } = homeContent;

export function HeroSection(): ReactElement {
  return (
    <section className="hero-section">
      <p className="page__kicker">{hero.kicker}</p>
      <h1 className="hero-section__title">{hero.title}</h1>
      <p className="hero-section__tagline">{hero.tagline}</p>
      <Link to="/catalogo/" className="home-page__cta">
        {hero.cta}
      </Link>
      <span className="hero-section__scroll-hint" aria-hidden="true">
        {hero.scrollHint} ↓
      </span>
    </section>
  );
}
