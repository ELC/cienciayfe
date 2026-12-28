import { createFileRoute, redirect } from "@tanstack/react-router";

import { loadSummaries } from "@content";
import { languageOf } from "@i18n";
import { ScientistCollection } from "@scientist";
import { siteName } from "@shared";

/**
 * Picks in the browser: a prerendered draw would be the same for every visitor.
 */
export const Route = createFileRoute("/$lang/catalog/random")({
  ssr: false,
  head: () => ({
    meta: [
      { title: siteName },
      { name: "robots", content: "noindex, noai, noimageai" },
    ],
  }),
  beforeLoad: async ({ params }) => {
    const language = languageOf(params.lang);
    const summaries = await loadSummaries(language);
    throw redirect({
      to: "/$lang/catalog/$slug/",
      params: {
        lang: language,
        slug: new ScientistCollection(summaries).random().slug,
      },
      replace: true,
    });
  },
});
