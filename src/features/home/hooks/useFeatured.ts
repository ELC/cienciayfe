import { useLoaderData } from "@tanstack/react-router";

import type { FieldLabels, ScientistSummary } from "@scientist";

type Featured = { scientists: ScientistSummary[]; fields: FieldLabels };

/** The featured scientists, and the names of their fields. */
export function useFeatured(): Featured {
  const { featured, fields } = useLoaderData({ from: "/$lang/" });
  return { scientists: featured, fields };
}
