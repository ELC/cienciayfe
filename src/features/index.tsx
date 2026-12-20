import type { ReactElement } from "react";
import { NavLink, type RouteObject } from "react-router-dom";

import { type AppFeature, hasNav } from "@shared";

import { aboutFeature } from "./about/index.js";
import { catalogFeature } from "./catalog/index.js";
import { homeFeature } from "./home/index.js";

const features: AppFeature[] = [homeFeature, catalogFeature, aboutFeature];

export const featureRoutes: RouteObject[] = features.flatMap(
  (feature) => feature.routes,
);

export const featureNavLinks: ReactElement[] = features
  .filter(hasNav)
  .map((feature) => (
    <NavLink
      key={feature.nav.path}
      to={feature.nav.path}
      end
      className={({ isActive }) =>
        isActive
          ? "app-layout__link app-layout__link--active"
          : "app-layout__link"
      }
    >
      {feature.nav.label}
    </NavLink>
  ));
