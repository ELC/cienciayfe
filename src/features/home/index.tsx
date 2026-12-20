import type { AppNavFeature } from "@shared";

import { HomePage } from "./HomePage.js";

export const homeFeature: AppNavFeature = {
  routes: [{ index: true, element: <HomePage /> }],
  nav: { path: "/", label: "Inicio" },
};
