import type { ReactElement } from "react";
import { Link, useLoaderData } from "@tanstack/react-router";

import { scientistContent } from "./data/index.js";

import "./page.scss";

type ScientistLayoutProps = { title: string };

function ScientistLayout({ title }: ScientistLayoutProps): ReactElement {
  return (
    <section className="page scientist-page">
      <h1 className="page__title">{title}</h1>
      <p>{scientistContent.comingSoon}</p>
      <Link to="/catalogo" className="scientist-page__back">
        {scientistContent.back}
      </Link>
    </section>
  );
}

export function ScientistPage(): ReactElement {
  const scientist = useLoaderData({ from: "/catalogo/$slug" });

  return <ScientistLayout title={scientist.name} />;
}

export function ScientistNotFound(): ReactElement {
  return <ScientistLayout title={scientistContent.notFound} />;
}
