/** Built by the `scientist-index` Vite plugin in `vite/`. */
declare module "virtual:scientist-index" {
  import type { Language } from "@i18n";
  import type { ScientistSummary } from "@scientist";

  export function loadSummaries(
    language: Language,
  ): Promise<ScientistSummary[]>;
}
