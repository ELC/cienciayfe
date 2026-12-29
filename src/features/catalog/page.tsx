import type { ReactElement } from "react";

import { FieldLegend, ScientistCard, SearchBox } from "./components/index.js";

import { useCatalogFilters, useCatalogPage } from "./hooks/index.js";
import "./page.scss";

export function CatalogPage(): ReactElement {
  const { text: content } = useCatalogPage();
  const filters = useCatalogFilters();

  const cards = filters.results.map(({ scientist, matches }) => (
    <li key={scientist.slug}>
      <ScientistCard scientist={scientist} dimmed={!matches} />
    </li>
  ));
  const empty = filters.hasMatches ? null : (
    <p className="catalog-page__empty" role="status">
      {content.search.empty}
    </p>
  );

  return (
    <section className="page page--wide">
      <p className="page__kicker">{content.kicker}</p>
      <h1 className="page__title">{content.title}</h1>
      <div className="catalog-page__toolbar">
        <SearchBox value={filters.typed} onChange={filters.search} />
        <FieldLegend selected={filters.field} onChange={filters.pickField} />
      </div>
      {empty}
      <ul className="catalog-page__grid">{cards}</ul>
    </section>
  );
}
