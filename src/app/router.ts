import { createRouter } from "@tanstack/react-router";

import { routerBasename } from "@shared";

import { routeTree } from "./routeTree.gen.js";

export const router = createRouter({ routeTree, basepath: routerBasename, defaultPreload: "intent" });
