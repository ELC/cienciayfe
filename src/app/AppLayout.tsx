import { Outlet } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { aboutNav } from "@features/about";
import { catalogNav, randomNav } from "@features/catalog";
import { chronologyNav } from "@features/chronology";
import { homeNav } from "@features/home";
import { usePageViewTracking } from "@shared";
import { LanguagePicker, LanguageSuggestion } from "@widgets/language";
import { SiteNav } from "@widgets/navigation";

import "./AppLayout.scss";

const navLinks = [homeNav, catalogNav, randomNav, chronologyNav, aboutNav];

export function AppLayout(): ReactElement {
  usePageViewTracking();
  return (
    <div className="app-layout">
      <div className="app-layout__nav">
        <SiteNav links={navLinks}>
          <LanguagePicker />
        </SiteNav>
      </div>
      <main className="app-layout__content">
        <Outlet />
      </main>
      <LanguageSuggestion />
    </div>
  );
}
