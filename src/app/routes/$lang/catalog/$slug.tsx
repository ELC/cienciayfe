import { createFileRoute, notFound } from "@tanstack/react-router";

import { loadLabels, loadScientist, loadSummaries, loadText } from "@content";
import { ScientistNotFound, ScientistPage } from "@features/scientist";
import { languageOf } from "@i18n";
import { ScientistCollection } from "@scientist";

import { scientistHead } from "../../../head.js";

export const Route = createFileRoute("/$lang/catalog/$slug")({
  loader: async ({ params }) => {
    const language = languageOf(params.lang);
    const [text, scientist, summaries, labels] = await Promise.all([
      loadText("scientist", language),
      loadScientist(params.slug, language),
      loadSummaries(language),
      loadLabels(language),
    ]);
    if (scientist === null) {
      throw notFound({ data: text });
    }
    const neighbors = new ScientistCollection(summaries).neighbors(
      scientist.slug,
    );
    return { text, scientist, neighbors, labels };
  },
  head: ({ loaderData, params }) =>
    loaderData === undefined
      ? {}
      : scientistHead(
          loaderData.scientist,
          languageOf(params.lang),
          loaderData.labels.fields[loaderData.scientist.personal.field],
        ),
  component: ScientistPage,
  notFoundComponent: ScientistNotFound,
});
