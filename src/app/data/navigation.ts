import { linkOptions } from "@tanstack/react-router";

import { scientists } from "@shared";

import { appContent } from "./content.js";
import type { NavEntry } from "./types.js";

const { nav } = appContent;

export const navEntries: NavEntry[] = [
  { label: nav.home, link: linkOptions({ to: "/" }) },
  { label: nav.catalog, link: linkOptions({ to: "/catalogo" }) },
  {
    label: nav.randomScientist,
    link: linkOptions({ to: "/catalogo/$slug", params: { slug: scientists.random().slug } }),
  },
  { label: nav.about, link: linkOptions({ to: "/acerca-de" }) },
];
