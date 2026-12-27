import type { Localized } from "../../i18n/index.js";
import { en } from "./en.js";
import { es } from "./es.js";
import type { Field } from "./field.js";

export { Field } from "./field.js";

export const fieldLabels: Localized<Record<Field, string>> = { es, en };
