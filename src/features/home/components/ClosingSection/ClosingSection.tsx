import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@i18n";

import { useHomePage } from "../../hooks/index.js";

export function ClosingSection(): ReactElement {
  const {
    text: { closing },
  } = useHomePage();
  const language = useLanguage();
  return (
    <section className="home-page__section home-page__section--closing">
      <h2 className="home-page__heading">{closing.title}</h2>
      <p className="home-page__text">{closing.text}</p>
      <Link
        to="/$lang/catalog/"
        params={{ lang: language }}
        className="home-page__cta"
      >
        {closing.cta}
      </Link>
    </section>
  );
}
