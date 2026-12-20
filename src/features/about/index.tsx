import type { AppNavFeature } from "@shared";

import { AboutPage } from "./AboutPage.js";

export const ABOUT_PATH = "acerca-de";

export const aboutFeature: AppNavFeature = {
  routes: [{ path: ABOUT_PATH, element: <AboutPage /> }],
  nav: { path: `/${ABOUT_PATH}`, label: "Acerca de" },
};
