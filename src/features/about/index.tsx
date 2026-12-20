import type { AppNavFeature } from "@shared";

import { AboutPage } from "./AboutPage.js";

const ABOUT_PATH = "about";

export const aboutFeature: AppNavFeature = {
  routes: [{ path: ABOUT_PATH, element: <AboutPage /> }],
  nav: { path: `/${ABOUT_PATH}`, label: "Acerca de" },
};
