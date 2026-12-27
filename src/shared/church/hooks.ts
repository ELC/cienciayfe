import { useLocalized } from "../i18n/index.js";
import { churchEvents } from "./data/index.js";
import type { ChurchEvent } from "./types.js";

/** Every church history event, in the page's language. */
export function useChurchEvents(): ChurchEvent[] {
  return useLocalized(churchEvents);
}
