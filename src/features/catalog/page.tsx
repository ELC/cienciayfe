import { type ReactElement, useState } from "react";

import { type Field, useScientists } from "@shared";

import { FieldLegend, ScientistCard } from "./components/index.js";

import { useCatalogContent } from "./hooks/index.js";
import "./page.scss";

export function CatalogPage(): ReactElement {
  const [selectedField, setSelectedField] = useState<Field | null>(null);
  const scientists = useScientists();
  const content = useCatalogContent();

  const visible =
    selectedField === null
      ? scientists.byBirthYear
      : scientists.byField(selectedField);
  const cards = visible.map((scientist) => (
    <li key={scientist.slug}>
      <ScientistCard scientist={scientist} />
    </li>
  ));

  return (
    <section className="page page--wide">
      <p className="page__kicker">{content.kicker}</p>
      <h1 className="page__title">{content.title}</h1>
      <FieldLegend selected={selectedField} onChange={setSelectedField} />
      <ul className="catalog-page__grid">{cards}</ul>
    </section>
  );
}
