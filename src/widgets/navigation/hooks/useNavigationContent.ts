import { useLoaderData } from "@tanstack/react-router";

import type { NavigationContent } from "@content";

/** This widget's words in the current page's language. */
export function useNavigationContent(): NavigationContent {
  return useLoaderData({ from: "/$lang" }).navigation;
}
