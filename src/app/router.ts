import { createRouter, type ParsedLocation } from "@tanstack/react-router";

import { routerBasename } from "@shared";

import { routeTree } from "./routeTree.gen.js";

type LocationChange = {
  fromLocation?: ParsedLocation;
  toLocation: ParsedLocation;
  pathChanged: boolean;
};

const scientistPath = /\/[a-z]{2}\/catalog\/[^/]+\/?$/;

/** Backward when the history index goes down, like flipping back a book. */
function pageTurn({
  fromLocation,
  toLocation,
  pathChanged,
}: LocationChange): string[] | false {
  if (fromLocation === undefined || !pathChanged) {
    return false;
  }
  if (
    !scientistPath.test(fromLocation.pathname) ||
    !scientistPath.test(toLocation.pathname)
  ) {
    return false;
  }
  const back = toLocation.state.__TSR_index < fromLocation.state.__TSR_index;
  return [back ? "page-turn-back" : "page-turn"];
}

/** A fresh router per render: the prerenderer renders pages concurrently. */
export function getRouter() {
  return createRouter({
    routeTree,
    basepath: routerBasename,
    // Pages are served as folder/index.html, which GitHub Pages redirects to
    // from the slashless URL.
    trailingSlash: "always",
    defaultPreload: "intent",
    defaultViewTransition: { types: pageTurn },
  });
}
