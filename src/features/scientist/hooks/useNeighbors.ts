import { useLoaderData } from "@tanstack/react-router";

import type { BirthNeighbors, ScientistSummary } from "@scientist";

/** The scientists born just before and after this page's. */
export function useNeighbors(): BirthNeighbors<ScientistSummary> {
  return useLoaderData({ from: "/$lang/catalog/$slug" }).neighbors;
}
