import type { RouteObject } from "react-router-dom";

export interface AppNavEntry {
  path: string;
  label: string;
}

export interface AppFeature {
  routes: RouteObject[];
}

export interface AppNavFeature extends AppFeature {
  nav: AppNavEntry;
}

export function hasNav(feature: AppFeature): feature is AppNavFeature {
  return "nav" in feature;
}
