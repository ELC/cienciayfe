import { useLoaderData } from "@tanstack/react-router";

import type { ScientistContent } from "@content";

/** This feature's words in the current page's language. */
export function useScientistContent(): ScientistContent {
  return useLoaderData({ from: "/$lang/catalog/$slug" }).text;
}
