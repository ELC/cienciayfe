import { createFileRoute } from "@tanstack/react-router";

import { loadText } from "@content";
import { AboutPage } from "@features/about";
import { languageOf } from "@i18n";

import { pageHead } from "../../head.js";

export const Route = createFileRoute("/$lang/about")({
  loader: async ({ params }) => {
    const language = languageOf(params.lang);
    const text = await loadText("about", language);
    return { text };
  },
  head: ({ loaderData, params }) =>
    loaderData === undefined
      ? {}
      : pageHead(loaderData.text.meta, {
          language: languageOf(params.lang),
          path: "about/",
        }),
  component: AboutPage,
});
