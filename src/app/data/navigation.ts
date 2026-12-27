import { linkOptions } from "@tanstack/react-router";

import { type Language } from "@i18n";

import type { AppContent, NavEntry } from "./types.js";

export function navEntries(
  { nav }: AppContent,
  language: Language,
): NavEntry[] {
  const params = { lang: language };
  return [
    { label: nav.home, link: linkOptions({ to: "/$lang/", params }) },
    {
      label: nav.catalog,
      link: linkOptions({
        to: "/$lang/catalog/",
        params,
        activeOptions: { exact: false },
      }),
    },
    {
      label: nav.randomScientist,
      link: linkOptions({
        to: "/$lang/catalog/random/",
        params,
        preload: false,
      }),
    },
    {
      label: nav.chronology,
      link: linkOptions({ to: "/$lang/chronology/", params }),
    },
    { label: nav.about, link: linkOptions({ to: "/$lang/about/", params }) },
  ];
}
