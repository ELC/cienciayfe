import {
  linkOptions,
  type LinkOptions,
  type RegisteredRouter,
} from "@tanstack/react-router";

import type { NavigationContent } from "@content";
import { type Language } from "@i18n";

export type NavEntry = {
  label: string;
  link: LinkOptions<RegisteredRouter, string, "/">;
};

export function navEntries(
  links: NavigationContent["links"],
  language: Language,
): NavEntry[] {
  const params = { lang: language };
  return [
    { label: links.home, link: linkOptions({ to: "/$lang/", params }) },
    {
      label: links.catalog,
      link: linkOptions({
        to: "/$lang/catalog/",
        params,
        activeOptions: { exact: false },
      }),
    },
    {
      label: links.random,
      link: linkOptions({
        to: "/$lang/catalog/random/",
        params,
        preload: false,
      }),
    },
    {
      label: links.chronology,
      link: linkOptions({ to: "/$lang/chronology/", params }),
    },
    { label: links.about, link: linkOptions({ to: "/$lang/about/", params }) },
  ];
}
