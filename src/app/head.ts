import type { AnyRouteMatch } from "@tanstack/react-router";

import { fieldLabels, type Scientist, siteUrl } from "@shared";

import { type PageMeta, seoContent } from "./data/index.js";

type Head = {
  meta: NonNullable<AnyRouteMatch["meta"]>;
  links: NonNullable<AnyRouteMatch["links"]>;
  scripts?: NonNullable<AnyRouteMatch["headScripts"]>;
};

type PageHeadOptions = {
  /** Path from the site root, without a leading slash. */
  path: string;
  image?: string;
};

function absolute(path: string): string {
  return new URL(path, siteUrl).href;
}

export function pageHead(
  { title, description }: PageMeta,
  { path, image }: PageHeadOptions,
): Head {
  const fullTitle =
    title === seoContent.siteName ? title : `${title} | ${seoContent.siteName}`;
  const url = absolute(path);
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
      ...imageMeta,
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function scientistHead(scientist: Scientist): Head {
  const { personal } = scientist;
  const path = `catalogo/${scientist.slug}/`;
  const head = pageHead(
    { title: personal.name, description: personal.hook },
    { path, image: personal.portrait.src },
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
    url: absolute(path),
    knowsAbout: fieldLabels[personal.field],
  };
  return {
    ...head,
    meta: [...head.meta, { property: "og:type", content: "profile" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(person) },
    ],
  };
}
