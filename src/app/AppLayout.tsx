import { Outlet } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { usePageViewTracking } from "@shared";
import { LanguagePicker, LanguageSuggestion } from "@widgets/language";
import { SiteNav } from "@widgets/navigation";

import "./AppLayout.scss";

export function AppLayout(): ReactElement {
  usePageViewTracking();
  return (
    <div className="app-layout">
      <SiteNav>
        <LanguagePicker />
      </SiteNav>
      <main className="app-layout__content">
        <Outlet />
      </main>
      <LanguageSuggestion />
    </div>
  );
}
