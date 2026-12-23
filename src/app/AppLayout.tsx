import { Link, type LinkComponentProps, Outlet } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { usePageViewTracking } from "@shared";

import { appContent, navEntries } from "./data/index.js";

import "./AppLayout.scss";

type NavLinkProps = Pick<LinkComponentProps, "className" | "activeProps" | "activeOptions">;

const navLinkProps: NavLinkProps = {
  className: "app-layout__link",
  activeProps: { className: "app-layout__link--active" },
  activeOptions: { exact: true },
};

export function AppLayout(): ReactElement {
  usePageViewTracking();

  const navLinks = navEntries.map(({ label, link }) => (
    <Link key={label} {...link} {...navLinkProps}>
      {label}
    </Link>
  ));

  return (
    <div className="app-layout">
      <nav className="app-layout__nav" aria-label={appContent.navLabel}>
        {navLinks}
      </nav>
      <main className="app-layout__content">
        <Outlet />
      </main>
    </div>
  );
}
