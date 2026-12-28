import { useLoaderData } from "@tanstack/react-router";

import type { AboutContent } from "@content";

/** This feature's words in the current page's language. */
export function useAboutContent(): AboutContent {
  return useLoaderData({ from: "/$lang/about" }).text;
}
