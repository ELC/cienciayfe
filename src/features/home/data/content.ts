import { type Localized } from "@i18n";

import { en } from "./en.js";
import { es } from "./es.js";
import type { HomeContent } from "./types.js";

export const homeContent: Localized<HomeContent> = { es, en };
