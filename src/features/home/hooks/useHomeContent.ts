import { useLoaderData } from "@tanstack/react-router";

import type { HomeContent } from "@content";

/** This feature's words in the current page's language. */
export function useHomeContent(): HomeContent {
  return useLoaderData({ from: "/$lang/" }).text;
}
