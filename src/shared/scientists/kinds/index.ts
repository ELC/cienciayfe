import type { Localized } from "../../i18n/index.js";
import type { LifeEventKind } from "../types.js";
import { en } from "./en.js";
import { es } from "./es.js";

export const lifeEventKindLabels: Localized<Record<LifeEventKind, string>> = {
  es,
  en,
};
