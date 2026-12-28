import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@i18n";

import { useHomePage } from "../../hooks/index.js";

export function IntroSection(): ReactElement {
  const {
    text: { intro },
  } = useHomePage();
  const language = useLanguage();
  return (
    <section className="home-page__section">
      <h2 className="home-page__heading">{intro.title}</h2>
      <p className="home-page__text">{intro.text}</p>
      <Link to="/$lang/about/" params={{ lang: language }}>
        {intro.link}
      </Link>
    </section>
  );
}
