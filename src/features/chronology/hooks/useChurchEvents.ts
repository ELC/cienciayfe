import { useLoaderData } from "@tanstack/react-router";

import type { ChurchEvent } from "@church";

/** Every church history event, in the page's language. */
export function useChurchEvents(): ChurchEvent[] {
  return useLoaderData({ from: "/$lang/chronology" }).church.events;
}
