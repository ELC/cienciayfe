import { Link, type LinkComponentProps, Outlet } from "@tanstack/react-router";
import { type ReactElement, useRef, useState } from "react";

import { usePageViewTracking } from "@shared";

import { appContent, navEntries } from "./data/index.js";
import { useCompactNav } from "./hooks.js";

import "./AppLayout.scss";

type NavLinkProps = Pick<
  LinkComponentProps,
  "className" | "activeProps" | "activeOptions"
>;

const navLinkProps: NavLinkProps = {
  className: "app-layout__link",
  activeProps: { className: "app-layout__link--active" },
  activeOptions: { exact: true },
};

type MenuButtonProps = { open: boolean; onToggle: () => void };

function MenuButton({ open, onToggle }: MenuButtonProps): ReactElement {
  return (
    <button
      type="button"
      className="app-layout__menu-button"
      aria-expanded={open}
      aria-controls="app-layout-links"
      aria-label={appContent.navLabel}
      onClick={onToggle}
    >
      <span className="app-layout__menu-icon" aria-hidden="true" />
    </button>
  );
}

export function AppLayout(): ReactElement {
  usePageViewTracking();
  const nav = useRef<HTMLElement>(null);
  const links = useRef<HTMLDivElement>(null);
  const compact = useCompactNav(nav, links);
  const [open, setOpen] = useState(false);
  const close = (): void => setOpen(false);
  const toggle = (): void => setOpen((wasOpen) => !wasOpen);
  const menuClass = open
    ? "app-layout__links--menu app-layout__links--open"
    : "app-layout__links--menu";
  const navClass = compact
    ? "app-layout__nav app-layout__nav--compact"
    : "app-layout__nav";
  const linksClass = `app-layout__links ${compact ? menuClass : ""}`;
  const menuButton = compact ? (
    <MenuButton open={open} onToggle={toggle} />
  ) : null;

  const navLinks = navEntries.map(({ label, link }) => (
    <Link key={label} {...navLinkProps} {...link} onClick={close}>
      {label}
    </Link>
  ));

  return (
    <div className="app-layout">
      <nav ref={nav} className={navClass} aria-label={appContent.navLabel}>
        {menuButton}
        <div
          ref={links}
          id="app-layout-links"
          className={linksClass}
          data-layout={compact ? "menu" : "row"}
          inert={compact && !open}
        >
          {navLinks}
        </div>
      </nav>
      <main className="app-layout__content">
        <Outlet />
      </main>
    </div>
  );
}
