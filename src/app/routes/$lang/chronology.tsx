import { createFileRoute } from "@tanstack/react-router";

import { ChronologyPage } from "@features/chronology";

import { dictionaries } from "../../data/index.js";
import { languageOf, pageHead } from "../../head.js";

export const Route = createFileRoute("/$lang/chronology")({
  head: ({ params }) => {
    const language = languageOf(params.lang);
    const meta = dictionaries[language].seo.chronology;
    return pageHead(meta, { language, path: "chronology/" });
  },
  component: ChronologyPage,
});
