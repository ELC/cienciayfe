import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@i18n";

import { useScientistContent } from "./hooks/index.js";
import "./page.scss";

export function ScientistNotFound(): ReactElement {
  const content = useScientistContent();
  const language = useLanguage();
  return (
    <section className="page scientist-page">
      <h1 className="page__title">{content.notFound}</h1>
      <Link
        to="/$lang/catalog/"
        params={{ lang: language }}
        className="scientist-page__back"
      >
        {content.back}
      </Link>
    </section>
  );
}
