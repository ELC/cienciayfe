import type { Language } from "@i18n";

import type { Labels } from "./types.js";

type LabelsModule = Partial<Record<Language, Labels>>;

const files = import.meta.glob<LabelsModule>("./[a-z][a-z].ts");

/** The enums' names in one language. */
export async function loadLabels(language: Language): Promise<Labels> {
  const labels = (await files[`./${language}.ts`]?.())?.[language];
  if (labels === undefined) {
    throw new Error(`No ${language} labels`);
  }
  return labels;
}
