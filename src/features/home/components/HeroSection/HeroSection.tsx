import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@i18n";

import { useHomePage } from "../../hooks/index.js";
import "./HeroSection.scss";

export function HeroSection(): ReactElement {
  const {
    text: { hero },
  } = useHomePage();
  const language = useLanguage();
  return (
    <section className="hero-section">
      <p className="page__kicker">{hero.kicker}</p>
      <h1 className="hero-section__title">{hero.title}</h1>
      <p className="hero-section__tagline">{hero.tagline}</p>
      <Link
        to="/$lang/catalog/"
        params={{ lang: language }}
        className="home-page__cta"
      >
        {hero.cta}
      </Link>
      <span className="hero-section__scroll-hint" aria-hidden="true">
        {hero.scrollHint} ↓
      </span>
    </section>
  );
}
