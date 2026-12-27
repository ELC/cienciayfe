import { type Localized } from "@i18n";

import { en } from "./en.js";
import { es } from "./es.js";
import type { LanguageContent } from "./types.js";

export const languageContent: Localized<LanguageContent> = { es, en };
