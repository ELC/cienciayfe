import type { ReactElement } from "react";
import { Outlet } from "react-router-dom";

import { featureNavLinks } from "@features";
import { usePageViewTracking } from "@shared";

import "./AppLayout.scss";

export function AppLayout(): ReactElement {
  usePageViewTracking();

  return (
    <div className="app-layout">
      <nav className="app-layout__nav" aria-label="Main">
        {featureNavLinks}
      </nav>
      <main className="app-layout__content">
        <Outlet />
      </main>
    </div>
  );
}
