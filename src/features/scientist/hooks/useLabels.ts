import { useLoaderData } from "@tanstack/react-router";

import type { Labels } from "@content";

export function useLabels(): Labels {
  return useLoaderData({ from: "/$lang/catalog/$slug" }).labels;
}
