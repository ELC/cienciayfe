import { linkOptions, redirect } from "@tanstack/react-router";

import { loadLabels, loadSummaries, loadText, type NavLink } from "@content";
import { languageOf } from "@i18n";
import { Field, ScientistCollection } from "@scientist";
import { headFrom, type LanguageParams } from "@seo";
import { siteName } from "@shared";

type LoaderContext = { params: LanguageParams };

const allFields: readonly unknown[] = Object.values(Field);
const isField = (value: unknown): value is Field => allFields.includes(value);

async function loader({ params }: LoaderContext) {
  const language = languageOf(params.lang);
  const [text, scientists, labels] = await Promise.all([
    loadText("catalog", language),
    loadSummaries(language),
    loadLabels(language),
  ]);
  return { text, scientists, fields: labels.fields };
}

export type CatalogPageData = Awaited<ReturnType<typeof loader>>;

/** The search box's text and the picked field, kept in the URL. */
export type CatalogSearch = { q?: string; field?: Field };

function validateSearch(search: Record<string, unknown>): CatalogSearch {
  const { q, field } = search;
  return {
    ...(typeof q === "string" && q !== "" ? { q } : {}),
    ...(isField(field) ? { field } : {}),
  };
}

export const catalogRoute = {
  validateSearch,
  loader,
  head: headFrom((data: CatalogPageData) => data.text.meta),
};

/** Sends the reader to a random scientist's page. */
async function toRandomScientist({ params }: LoaderContext): Promise<never> {
  const language = languageOf(params.lang);
  const summaries = await loadSummaries(language);
  throw redirect({
    to: "/$lang/catalog/$slug/",
    params: {
      lang: language,
      slug: new ScientistCollection(summaries).random().slug,
    },
    replace: true,
  });
}

/**
 * Picks in the browser: a prerendered draw would be the same for every visitor.
 */
export const randomRoute = {
  ssr: false,
  head: () => ({
    meta: [
      { title: siteName },
      { name: "robots", content: "noindex, noai, noimageai" },
    ],
  }),
  beforeLoad: toRandomScientist,
};

export const catalogNav: NavLink = {
  id: "catalog",
  link: (lang) =>
    linkOptions({
      to: "/$lang/catalog/",
      params: { lang },
      activeOptions: { exact: false },
    }),
};

export const randomNav: NavLink = {
  id: "random",
  link: (lang) =>
    linkOptions({
      to: "/$lang/catalog/random/",
      params: { lang },
      preload: false,
    }),
};
