import { useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import type { Field, ScientistSummary } from "@scientist";

import { scrollToTop, withViewTransition } from "./transitions.js";
import { useCatalogPage } from "./useCatalogPage.js";

type CatalogResult = { scientist: ScientistSummary; matches: boolean };

type CatalogFilters = {
  /** What the search box shows, ahead of the transition that applies it. */
  typed: string;
  search: (query: string) => void;
  field: Field | null;
  pickField: (field: Field | null) => void;
  /** The field's scientists by birth year, the query's matches first. */
  results: CatalogResult[];
  hasMatches: boolean;
};

/**
 * The catalog's search and field filter. They change in local state, inside
 * view transitions (which need synchronous renders), and are mirrored to the
 * URL so they survive reloads and back navigation.
 */
export function useCatalogFilters(): CatalogFilters {
  const { scientists } = useCatalogPage();
  const url = useSearch({ from: "/$lang/catalog/" });
  const navigate = useNavigate({ from: "/$lang/catalog/" });
  const [typed, setTyped] = useState(url.q ?? "");
  const [query, setQuery] = useState(typed);
  const [field, setField] = useState<Field | null>(url.field ?? null);

  useEffect(() => {
    const q = query === "" ? undefined : query;
    void navigate({ search: { q, field: field ?? undefined }, replace: true });
  }, [query, field, navigate]);

  const search = (value: string): void => {
    setTyped(value);
    withViewTransition(() => setQuery(value));
  };
  const pickField = (value: Field | null): void => {
    void scrollToTop().then(() => withViewTransition(() => setField(value)));
  };

  const inField =
    field === null ? scientists.byBirthYear : scientists.byField(field);
  const matching = scientists.search(query);
  const toResult = (scientist: ScientistSummary): CatalogResult => ({
    scientist,
    matches: matching.has(scientist),
  });
  const results = inField
    .map(toResult)
    .toSorted((a, b) => Number(b.matches) - Number(a.matches));
  const hasMatches = results.some((result) => result.matches);

  return { typed, search, field, pickField, results, hasMatches };
}
