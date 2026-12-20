import { type CSSProperties, type ReactElement, useState } from "react";
import { flushSync } from "react-dom";

import { scientists } from "../../data/index.js";
import { FieldLegend, ScientistCard } from "../index.js";
import type { Field } from "../../scientist.js";

import "./CatalogPage.scss";

function withViewTransition(update: () => void): void {
  if (!document.startViewTransition) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}

export function CatalogPage(): ReactElement {
  const [selectedField, setSelectedField] = useState<Field | null>(null);

  const toggleField = (field: Field): void =>
    withViewTransition(() =>
      setSelectedField((current) => (current === field ? null : field)),
    );
  const visible =
    selectedField === null ? scientists : scientists.filter((s) => s.field === selectedField);
  const cards = visible.map((scientist) => {
    const transitionStyle = {
      viewTransitionName: `scientist-${scientist.slug}`,
      viewTransitionClass: "catalog-card",
    } as CSSProperties;

    return (
      <li key={scientist.slug} style={transitionStyle}>
        <ScientistCard scientist={scientist} />
      </li>
    );
  });

  return (
    <section className="page page--wide">
      <p className="page__kicker">«Los cielos cuentan la gloria de Dios» — Salmo 19</p>
      <h1 className="page__title">Científicos</h1>
      <FieldLegend selected={selectedField} onToggle={toggleField} />
      <ul className="catalog-page__grid">{cards}</ul>
    </section>
  );
}
