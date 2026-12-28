import { useLoaderData } from "@tanstack/react-router";

import type { FieldLabels } from "@scientist";

export function useFieldLabels(): FieldLabels {
  return useLoaderData({ from: "/$lang/catalog/" }).fields;
}
