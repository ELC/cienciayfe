import type { AppNavFeature } from "@shared";

import { CatalogPage, ScientistPlaceholderPage } from "./components/index.js";
import { CATALOG_PATH } from "./paths.js";

export { FeaturedScientists } from "./components/index.js";
export { CATALOG_PATH } from "./paths.js";

export const catalogFeature: AppNavFeature = {
  routes: [
    { path: CATALOG_PATH, element: <CatalogPage /> },
    { path: `${CATALOG_PATH}/:slug`, element: <ScientistPlaceholderPage /> },
  ],
  nav: { path: `/${CATALOG_PATH}`, label: "Catálogo" },
};
