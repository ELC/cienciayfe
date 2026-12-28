import {
  linkOptions,
  type LinkOptions,
  type RegisteredRouter,
} from "@tanstack/react-router";

import type { NavigationLinks } from "@content";
import { type Language } from "@i18n";

export type NavEntry = {
  label: string;
  link: LinkOptions<RegisteredRouter, string, "/">;
};

export function navEntries(
  nav: NavigationLinks,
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
