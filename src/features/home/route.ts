import { linkOptions } from "@tanstack/react-router";

import { loadLabels, loadSummaries, loadText, type NavLink } from "@content";
import { languageOf } from "@i18n";
import { ScientistCollection } from "@scientist";
import { headFrom, type LanguageParams } from "@seo";

type LoaderContext = { params: LanguageParams };

async function loader({ params }: LoaderContext) {
  const language = languageOf(params.lang);
  const [text, summaries, labels] = await Promise.all([
    loadText("home", language),
    loadSummaries(language),
    loadLabels(language),
  ]);
  const { featured } = new ScientistCollection(summaries);
  return { text, featured, fields: labels.fields };
}

export type HomePageData = Awaited<ReturnType<typeof loader>>;

export const homeRoute = {
  loader,
  head: headFrom((data: HomePageData) => data.text.meta),
};

export const homeNav: NavLink = {
  id: "home",
  link: (lang) => linkOptions({ to: "/$lang/", params: { lang } }),
};
