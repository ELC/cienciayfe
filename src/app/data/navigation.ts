import { linkOptions } from "@tanstack/react-router";

import { appContent } from "./content.js";
import type { NavEntry } from "./types.js";

const { nav } = appContent;

export const navEntries: NavEntry[] = [
  { label: nav.home, link: linkOptions({ to: "/" }) },
  {
    label: nav.catalog,
    link: linkOptions({
      to: "/catalogo/",
      activeOptions: { exact: false },
    }),
  },
  {
    label: nav.randomScientist,
    link: linkOptions({ to: "/catalogo/random/", preload: false }),
  },
  {
    label: nav.chronology,
    link: linkOptions({ to: "/cronologia/" }),
  },
  { label: nav.about, link: linkOptions({ to: "/acerca-de/" }) },
];
