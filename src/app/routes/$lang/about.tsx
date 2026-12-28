import { createFileRoute } from "@tanstack/react-router";

import { loadText } from "@content";
import { AboutPage } from "@features/about";

import { languageOf, pageHead } from "../../head.js";

export const Route = createFileRoute("/$lang/about")({
  loader: async ({ params }) => {
    const language = languageOf(params.lang);
    const [text, { seo }] = await Promise.all([
      loadText("about", language),
      loadText("app", language),
    ]);
    return { text, meta: seo.about };
  },
  head: ({ loaderData, params }) =>
    loaderData === undefined
      ? {}
      : pageHead(loaderData.meta, {
          language: languageOf(params.lang),
          path: "about/",
        }),
  component: AboutPage,
});
