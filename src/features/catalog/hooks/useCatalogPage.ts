import { useLoaderData } from "@tanstack/react-router";
import { useMemo } from "react";

import type { CatalogContent } from "@content";
import {
  type FieldLabels,
  ScientistCollection,
  type ScientistSummary,
} from "@scientist";

type CatalogPage = {
  text: CatalogContent;
  fields: FieldLabels;
  scientists: ScientistCollection<ScientistSummary>;
};

/** What the catalog shows, in the page's language. */
export function useCatalogPage(): CatalogPage {
  const data = useLoaderData({ from: "/$lang/catalog/" });
  const scientists = useMemo(
    () => new ScientistCollection(data.scientists),
    [data.scientists],
  );
  return { ...data, scientists };
}
