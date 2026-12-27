import { createFileRoute, redirect } from "@tanstack/react-router";

import { scientists } from "@shared";

import { dictionaries } from "../../../data/index.js";
import { languageOf } from "../../../head.js";

/**
 * Picks in the browser: a prerendered draw would be the same for every visitor.
 */
export const Route = createFileRoute("/$lang/catalog/random")({
  ssr: false,
  head: ({ params }) => {
    const { app, seo } = dictionaries[languageOf(params.lang)];
    return {
      meta: [
        { title: `${app.nav.randomScientist} | ${seo.siteName}` },
        { name: "robots", content: "noindex, noai, noimageai" },
      ],
    };
  },
  beforeLoad: ({ params }) => {
    const language = languageOf(params.lang);
    throw redirect({
      to: "/$lang/catalog/$slug/",
      params: { lang: language, slug: scientists[language].random().slug },
      replace: true,
    });
  },
});
