import { type Localized } from "@i18n";

import { en } from "./en.js";
import { es } from "./es.js";
import type { ChronologyContent } from "./types.js";

export const chronologyContent: Localized<ChronologyContent> = { es, en };
