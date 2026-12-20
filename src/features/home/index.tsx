import { AppNavFeature } from "@shared";

import { HomePage } from "./HomePage.js";

export const homeFeature = new AppNavFeature(
  [{ index: true, element: <HomePage /> }],
  { path: "/", label: "Inicio" },
);
