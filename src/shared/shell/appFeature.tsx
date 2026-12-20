import type { ReactElement } from "react";
import { Route } from "react-router-dom";

export type AppFeatureHomeEntry = {
  path: string;
  label: string;
};

export type AppFeatureRouteInit = {
  path: string;
  element: ReactElement;
};

export type AppFeatureInit = {
  id: string;
  routes: AppFeatureRouteInit[];
  homeEntries: AppFeatureHomeEntry[];
};

export class AppFeature {
  readonly id: string;
  readonly routes: AppFeatureRouteInit[];
  readonly homeEntries: AppFeatureHomeEntry[];

  constructor(init: AppFeatureInit) {
    this.id = init.id;
    this.routes = init.routes;
    this.homeEntries = init.homeEntries;
  }

  get routeElements(): ReactElement[] {
    return this.routes.map((route) => (
      <Route key={route.path} path={route.path} element={route.element} />
    ));
  }
}

export class AppFeatures {
  constructor(readonly items: readonly AppFeature[]) {}

  routeElements(): ReactElement[] {
    return this.items.flatMap((feature) => feature.routeElements);
  }

  homeEntries(): AppFeatureHomeEntry[] {
    return this.items.flatMap((feature) => feature.homeEntries);
  }
}
