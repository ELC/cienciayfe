import type { AnyRouteMatch } from "@tanstack/react-router";

import {
  defaultLanguage,
  isLanguage,
  type Language,
  languageLocales,
  languages,
} from "@i18n";
import type { PageMeta } from "@content";
import type { Scientist } from "@scientist";
import { siteName, siteUrl } from "@shared";

type Head = {
  meta: NonNullable<AnyRouteMatch["meta"]>;
  links: NonNullable<AnyRouteMatch["links"]>;
  scripts?: NonNullable<AnyRouteMatch["headScripts"]>;
};

type PageHeadOptions = {
  language: Language;
  /** Path after the language prefix, without a leading slash. */
  path: string;
  image?: string;
};

/** The `$lang` param as a language; the `$lang` route rejects others. */
export function languageOf(param: string): Language {
  return isLanguage(param) ? param : defaultLanguage;
}

function absolute(path: string): string {
  return new URL(path, siteUrl).href;
}

/** Every language's version of the page, for search engines. */
function alternates(path: string): Head["links"] {
  return [
    ...languages.map((language) => ({
      rel: "alternate",
      hrefLang: language,
      href: absolute(`${language}/${path}`),
    })),
    {
      rel: "alternate",
      hrefLang: "x-default",
      href: absolute(path === "" ? "" : `${defaultLanguage}/${path}`),
    },
  ];
}

export function pageHead(
  { title, description }: PageMeta,
  { language, path, image }: PageHeadOptions,
): Head {
  const fullTitle = title === siteName ? title : `${title} | ${siteName}`;
  const url = absolute(`${language}/${path}`);
  const imageMeta = image
    ? [
        { property: "og:image", content: absolute(image) },
        { name: "twitter:card", content: "summary_large_image" },
      ]
    : [{ name: "twitter:card", content: "summary" }];
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:locale", content: languageLocales[language] },
      ...imageMeta,
    ],
    links: [{ rel: "canonical", href: url }, ...alternates(path)],
  };
}

/** `field` is the scientist's field, named in `language`. */
export function scientistHead(
  scientist: Scientist,
  language: Language,
  field: string,
): Head {
  const { personal } = scientist;
  const path = `catalog/${scientist.slug}/`;
  const head = pageHead(
    { title: personal.name, description: personal.hook },
    { language, path, image: personal.portrait.src },
  );
  const death =
    personal.died === undefined ? {} : { deathDate: String(personal.died) };
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    birthDate: String(personal.born),
    ...death,
    description: personal.hook,
    image: absolute(personal.portrait.src),
    url: absolute(`${language}/${path}`),
    knowsAbout: field,
  };
  return {
    ...head,
    meta: [...head.meta, { property: "og:type", content: "profile" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(person) },
    ],
  };
}
