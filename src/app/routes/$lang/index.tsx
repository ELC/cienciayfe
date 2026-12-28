import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@features/home";

import { dictionaries } from "../../data/index.js";
import { languageOf, pageHead } from "../../head.js";

export const Route = createFileRoute("/$lang/")({
  head: ({ params }) => {
    const language = languageOf(params.lang);
    return pageHead(dictionaries[language].seo.home, { language, path: "" });
  },
  component: HomePage,
});
