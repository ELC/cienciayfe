import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { homeContent } from "../../data/index.js";

const { closing } = homeContent;

export function ClosingSection(): ReactElement {
  return (
    <section className="home-page__section home-page__section--closing">
      <h2 className="home-page__heading">{closing.title}</h2>
      <p className="home-page__text">{closing.text}</p>
      <Link to="/catalogo/" className="home-page__cta">
        {closing.cta}
      </Link>
    </section>
  );
}
