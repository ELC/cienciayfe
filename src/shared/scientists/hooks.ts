import { useLocalized } from "../i18n/index.js";
import { scientists } from "./data/index.js";
import type { ScientistCollection } from "./scientistCollection.js";

/** Every scientist, in the page's language. */
export function useScientists(): ScientistCollection {
  return useLocalized(scientists);
}
