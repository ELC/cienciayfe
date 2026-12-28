import { useLoaderData } from "@tanstack/react-router";

import type { ChronologyContent } from "@content";

/** This feature's words in the current page's language. */
export function useChronologyContent(): ChronologyContent {
  return useLoaderData({ from: "/$lang/chronology" }).text;
}
