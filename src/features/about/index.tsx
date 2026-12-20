import { AppFeature } from "@shared/shell";

import { AboutPage } from "./AboutPage.js";

export const aboutFeature = new AppFeature({
  id: "about",
  routes: [{ path: "about", element: <AboutPage /> }],
  homeEntries: [{ path: "/about", label: "Acerca de" }],
});
