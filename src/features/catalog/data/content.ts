import { type Localized } from "@i18n";

import { en } from "./en.js";
import { es } from "./es.js";
import type { CatalogContent } from "./types.js";

export const catalogContent: Localized<CatalogContent> = { es, en };
