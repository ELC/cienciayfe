import { useLoaderData } from "@tanstack/react-router";
import { useMemo } from "react";

import { ScientistCollection, type ScientistSummary } from "@scientist";

/** Every scientist's summary, in the page's language. */
export function useScientists(): ScientistCollection<ScientistSummary> {
  const { scientists } = useLoaderData({ from: "/$lang/catalog/" });
  return useMemo(() => new ScientistCollection(scientists), [scientists]);
}
