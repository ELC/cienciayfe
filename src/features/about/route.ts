import { linkOptions } from "@tanstack/react-router";

import { loadText, type NavLink } from "@content";
import { languageOf } from "@i18n";
import { headFrom, type LanguageParams } from "@seo";

type LoaderContext = { params: LanguageParams };

async function loader({ params }: LoaderContext) {
  const text = await loadText("about", languageOf(params.lang));
  return { text };
}

export type AboutPageData = Awaited<ReturnType<typeof loader>>;

export const aboutRoute = {
  loader,
  head: headFrom((data: AboutPageData) => data.text.meta),
};

export const aboutNav: NavLink = {
  id: "about",
  link: (lang) => linkOptions({ to: "/$lang/about/", params: { lang } }),
};
