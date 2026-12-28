import type { AnyRouteMatch } from "@tanstack/react-router";

import {
  defaultLanguage,
  type Language,
  languageLocales,
  languageOf,
  languages,
} from "../i18n/index.js";
import { routerBasename, siteName, siteUrl } from "../config.js";
import type { PageMeta } from "../types.js";

export type Head = {
  meta: NonNullable<AnyRouteMatch["meta"]>;
  links: NonNullable<AnyRouteMatch["links"]>;
  scripts?: NonNullable<AnyRouteMatch["headScripts"]>;
};

export type LanguageParams = { lang: string };

/** What a route's `head` gets that a page's head needs. */
export type PageMatch = { pathname: string; params: LanguageParams };

/** A route `head`'s argument, typed by its loader's data. */
export type HeadContext<Data> = { loaderData?: Data; match: PageMatch };

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).href;
}

/** The page's path after the base and language prefix, without a slash. */
function pagePath({ pathname }: PageMatch): string {
  const base = routerBasename ?? "";
  const withinSite = pathname.startsWith(base)
    ? pathname.slice(base.length)
    : pathname;
  return withinSite.replace(/^\/[a-z]{2}(\/|$)/, "");
}

/** Every language's version of the page, for search engines. */
function alternates(path: string): Head["links"] {
  return [
    ...languages.map((language) => ({
      rel: "alternate",
      hrefLang: language,
      href: absoluteUrl(`${language}/${path}`),
    })),
    {
      rel: "alternate",
      hrefLang: "x-default",
      href: absoluteUrl(path === "" ? "" : `${defaultLanguage}/${path}`),
    },
  ];
}

function imageMeta(image: string | undefined): Head["meta"] {
  return image
    ? [
        { property: "og:image", content: absoluteUrl(image) },
        { name: "twitter:card", content: "summary_large_image" },
      ]
    : [{ name: "twitter:card", content: "summary" }];
}

/** The page's URL and language, from the route match. */
export function pageUrl(match: PageMatch): string {
  const language: Language = languageOf(match.params.lang);
  return absoluteUrl(`${language}/${pagePath(match)}`);
}

/**
 * Title, description, canonical URL, every language's alternate and social
 * previews, for the matched page. `image` is a site path or URL.
 */
export function pageHead(
  { title, description }: PageMeta,
  match: PageMatch,
  image?: string,
): Head {
  const fullTitle = title === siteName ? title : `${title} | ${siteName}`;
  const url = pageUrl(match);
  const locale = languageLocales[languageOf(match.params.lang)];
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:locale", content: locale },
      ...imageMeta(image),
    ],
    links: [{ rel: "canonical", href: url }, ...alternates(pagePath(match))],
  };
}

type HeadFn<Data> = (context: HeadContext<Data>) => Partial<Head>;

/** A route `head` from the page meta its loader's data holds. */
export function headFrom<Data>(meta: (data: Data) => PageMeta): HeadFn<Data> {
  return ({ loaderData, match }) =>
    loaderData === undefined ? {} : pageHead(meta(loaderData), match);
}
