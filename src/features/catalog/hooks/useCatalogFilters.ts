import { useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import type { Field, ScientistSummary } from "@scientist";

import { scrollToTop, withViewTransition } from "./transitions.js";
import { useCatalogPage } from "./useCatalogPage.js";

export type CatalogResult = { scientist: ScientistSummary; matches: boolean };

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

type Scientists = ReturnType<typeof useCatalogPage>["scientists"];

/** `query` is the applied search, behind `typed` while its transition
 * runs. */
type FilterState = {
  typed: string;
  query: string;
  search: (query: string) => void;
  field: Field | null;
  pickField: (field: Field | null) => void;
};

function catalogResults(
  scientists: Scientists,
  query: string,
  field: Field | null,
): CatalogResult[] {
  const inField =
    field === null ? scientists.byBirthYear : scientists.byField(field);
  const matching = scientists.search(query);
  const toResult = (scientist: ScientistSummary): CatalogResult => ({
    scientist,
    matches: matching.has(scientist),
  });
  return inField
    .map(toResult)
    .toSorted((a, b) => Number(b.matches) - Number(a.matches));
}

function useFilterState(): FilterState {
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
  return { typed, query, search, field, pickField };
}

/**
 * The catalog's search and field filter. They change in local state, inside
 * view transitions (which need synchronous renders), and are mirrored to the
 * URL so they survive reloads and back navigation.
 */
export function useCatalogFilters(): CatalogFilters {
  const { scientists } = useCatalogPage();
  const { query, ...filters } = useFilterState();
  const results = catalogResults(scientists, query, filters.field);
  const hasMatches = results.some((result) => result.matches);
  return { ...filters, results, hasMatches };
}
