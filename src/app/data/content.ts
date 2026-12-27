import { type Localized } from "@i18n";

import { en } from "./en.js";
import { es } from "./es.js";
import type { AppDictionary } from "./types.js";

export const dictionaries: Localized<AppDictionary> = { es, en };
