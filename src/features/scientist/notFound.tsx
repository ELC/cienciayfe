import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { scientistContent } from "./data/index.js";

import "./page.scss";

export function ScientistNotFound(): ReactElement {
  return (
    <section className="page scientist-page">
      <h1 className="page__title">{scientistContent.notFound}</h1>
      <Link to="/catalogo/" className="scientist-page__back">
        {scientistContent.back}
      </Link>
    </section>
  );
}
