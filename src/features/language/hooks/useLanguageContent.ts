import { useLoaderData } from "@tanstack/react-router";

import type { LanguageContent } from "@content";

/** This feature's words in the current page's language. */
export function useLanguageContent(): LanguageContent {
  return useLoaderData({ from: "/$lang" }).language;
}
