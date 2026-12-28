import { Link, type LinkComponentProps } from "@tanstack/react-router";
import { type ReactElement, type ReactNode, useRef } from "react";

import { useLanguage } from "@i18n";

import { navEntries } from "../../data/index.js";
import { useNavigationContent } from "../../hooks/index.js";
import { useCompactNav, useMenu } from "./hooks.js";

import "./SiteNav.scss";

const linksId = "site-nav-links";

type NavLinkProps = Pick<
  LinkComponentProps,
  "className" | "activeProps" | "activeOptions"
>;

const navLinkProps: NavLinkProps = {
  className: "site-nav__link",
  activeProps: { className: "site-nav__link--active" },
  activeOptions: { exact: true },
};

type MenuButtonProps = {
  label: string;
  open: boolean;
  onToggle: () => void;
};

function MenuButton({ label, open, onToggle }: MenuButtonProps): ReactElement {
  return (
    <button
      type="button"
      className="site-nav__menu-button"
      aria-expanded={open}
      aria-controls={linksId}
      aria-label={label}
      onClick={onToggle}
    >
      <span className="site-nav__menu-icon" aria-hidden="true" />
    </button>
  );
}

type SiteNavProps = { children?: ReactNode };

/**
 * The site's links in a row, or behind a menu button when they don't fit.
 * `children` sit after the links, in the same row or menu.
 */
export function SiteNav({ children }: SiteNavProps): ReactElement {
  const language = useLanguage();
  const { label, links: linkText } = useNavigationContent();
  const nav = useRef<HTMLElement>(null);
  const links = useRef<HTMLDivElement>(null);
  const compact = useCompactNav(nav, links);
  const { open, toggle, close } = useMenu();
  const menuClass = open
    ? "site-nav__links--menu site-nav__links--open"
    : "site-nav__links--menu";
  const navClass = compact ? "site-nav site-nav--compact" : "site-nav";
  const linksClass = `site-nav__links ${compact ? menuClass : ""}`;
  const menuButton = compact ? (
    <MenuButton label={label} open={open} onToggle={toggle} />
  ) : null;

  const navLinks = navEntries(linkText, language).map(({ label, link }) => (
    <Link key={label} {...navLinkProps} {...link} onClick={close}>
      {label}
    </Link>
  ));

  return (
    <nav ref={nav} className={navClass} aria-label={label}>
      {menuButton}
      <div
        ref={links}
        id={linksId}
        className={linksClass}
        data-layout={compact ? "menu" : "row"}
        inert={compact && !open}
      >
        {navLinks}
        {children}
      </div>
    </nav>
  );
}
