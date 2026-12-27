import { type Localized } from "@i18n";

import { en } from "./en.js";
import { es } from "./es.js";
import type { AboutContent } from "./types.js";

export const aboutContent: Localized<AboutContent> = { es, en };
