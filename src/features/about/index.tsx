import { AppNavFeature } from "@shared";

import { AboutPage } from "./AboutPage.js";

const ABOUT_PATH = "about";

export const aboutFeature = new AppNavFeature(
  [{ path: ABOUT_PATH, element: <AboutPage /> }],
  { path: `/${ABOUT_PATH}`, label: "Acerca de" },
);
