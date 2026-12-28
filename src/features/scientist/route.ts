import { notFound } from "@tanstack/react-router";

import { loadLabels, loadScientist, loadSummaries, loadText } from "@content";
import { languageOf } from "@i18n";
import { type Scientist, ScientistCollection } from "@scientist";
import {
  absoluteUrl,
  type Head,
  type HeadContext,
  type LanguageParams,
  pageHead,
  pageUrl,
} from "@seo";

type SlugParams = { slug: string };
type ScientistParams = LanguageParams & SlugParams;
type LoaderContext = { params: ScientistParams };

async function loader({ params }: LoaderContext) {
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
}

export type ScientistPageData = Awaited<ReturnType<typeof loader>>;

/** Schema.org's Person, so search engines know who the page is about. */
function person(scientist: Scientist, url: string, field: string): string {
  const { personal } = scientist;
  const death =
    personal.died === undefined ? {} : { deathDate: String(personal.died) };
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    birthDate: String(personal.born),
    ...death,
    description: personal.hook,
    image: absoluteUrl(personal.portrait.src),
    url,
    knowsAbout: field,
  });
}

function head({
  loaderData,
  match,
}: HeadContext<ScientistPageData>): Partial<Head> {
  if (loaderData === undefined) {
    return {};
  }
  const { scientist, labels } = loaderData;
  const { personal } = scientist;
  const base = pageHead(
    { title: personal.name, description: personal.hook },
    match,
    personal.portrait.src,
  );
  const field = labels.fields[personal.field];
  return {
    ...base,
    meta: [...base.meta, { property: "og:type", content: "profile" }],
    scripts: [
      {
        type: "application/ld+json",
        children: person(scientist, pageUrl(match), field),
      },
    ],
  };
}

export const scientistRoute = { loader, head };
