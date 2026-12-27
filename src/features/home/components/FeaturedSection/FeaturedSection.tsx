import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { homeContent } from "../../data/index.js";
import { FeaturedScientists } from "../index.js";

const { featured } = homeContent;

export function FeaturedSection(): ReactElement {
  return (
    <section className="home-page__section home-page__section--wide">
      <h2 className="home-page__heading">{featured.title}</h2>
      <FeaturedScientists />
      <Link className="home-page__more" to="/catalogo/">
        {featured.link}
      </Link>
    </section>
  );
}
