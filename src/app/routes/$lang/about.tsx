import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@features/about";

import { dictionaries } from "../../data/index.js";
import { languageOf, pageHead } from "../../head.js";

export const Route = createFileRoute("/$lang/about")({
  head: ({ params }) => {
    const language = languageOf(params.lang);
    const meta = dictionaries[language].seo.about;
    return pageHead(meta, { language, path: "about/" });
  },
  component: AboutPage,
});
