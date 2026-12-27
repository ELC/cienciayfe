import type { Localized } from "../../i18n/index.js";
import type { Denomination } from "./denomination.js";
import { en } from "./en.js";
import { es } from "./es.js";

export { Denomination } from "./denomination.js";

export const denominationLabels: Localized<Record<Denomination, string>> = {
  es,
  en,
};
