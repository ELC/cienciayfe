import { linkOptions } from "@tanstack/react-router";

import { loadSummaries, loadText, type NavLink } from "@content";
import { languageOf } from "@i18n";
import { headFrom, type LanguageParams } from "@seo";

type LoaderContext = { params: LanguageParams };

async function loader({ params }: LoaderContext) {
  const language = languageOf(params.lang);
  const [text, summaries] = await Promise.all([
    loadText("home", language),
    loadSummaries(language),
  ]);
  return { text, all: summaries };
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
