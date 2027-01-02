import type { ReactElement } from "react";

import { FieldLegend, ScientistCard, SearchBox } from "./components/index.js";

import {
  type CatalogResult,
  useCatalogFilters,
  useCatalogPage,
} from "./hooks/index.js";
import "./page.scss";

type CatalogItemProps = { result: CatalogResult };

function CatalogItem({ result }: CatalogItemProps): ReactElement {
  const dimmed = !result.matches;
  return (
    <li>
      <ScientistCard scientist={result.scientist} dimmed={dimmed} />
    </li>
  );
}

type NoMatchesProps = { hasMatches: boolean; message: string };

function NoMatches({
  hasMatches,
  message,
}: NoMatchesProps): ReactElement | null {
  if (hasMatches) return null;
  return (
    <p className="catalog-page__empty" role="status">
      {message}
    </p>
  );
}

export function CatalogPage(): ReactElement {
  const { text: content } = useCatalogPage();
  const filters = useCatalogFilters();

  const cards = filters.results.map((result) => (
    <CatalogItem key={result.scientist.slug} result={result} />
  ));

  return (
    <section className="page page--wide">
      <p className="page__kicker">{content.kicker}</p>
      <h1 className="page__title">{content.title}</h1>
      <div className="catalog-page__toolbar">
        <SearchBox value={filters.typed} onChange={filters.search} />
        <FieldLegend selected={filters.field} onChange={filters.pickField} />
      </div>
      <NoMatches
        hasMatches={filters.hasMatches}
        message={content.search.empty}
      />
      <ul className="catalog-page__grid">{cards}</ul>
    </section>
  );
}
