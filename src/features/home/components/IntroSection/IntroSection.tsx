import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { homeContent } from "../../data/index.js";

const { intro } = homeContent;

export function IntroSection(): ReactElement {
  return (
    <section className="home-page__section">
      <h2 className="home-page__heading">{intro.title}</h2>
      <p className="home-page__text">{intro.text}</p>
      <Link to="/acerca-de/">{intro.link}</Link>
    </section>
  );
}
