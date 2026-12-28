import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@i18n";

import { FeaturedScientists } from "../index.js";
import { useHomePage } from "../../hooks/index.js";

export function FeaturedSection(): ReactElement {
  const {
    text: { featured },
  } = useHomePage();
  const language = useLanguage();
  return (
    <section className="home-page__section home-page__section--wide">
      <h2 className="home-page__heading">{featured.title}</h2>
      <FeaturedScientists />
      <Link
        className="home-page__more"
        to="/$lang/catalog/"
        params={{ lang: language }}
      >
        {featured.link}
      </Link>
    </section>
  );
}
