import { Link, type LinkComponentProps } from "@tanstack/react-router";
import type { ReactElement, ReactNode } from "react";

import type { NavLink } from "@content";
import { useLanguage } from "@i18n";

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

type NavItemProps = { entry: NavLink; onClick: () => void };

function NavItem({ entry, onClick }: NavItemProps): ReactElement {
  const language = useLanguage();
  const { links: linkText } = useNavigationContent();
  const target = entry.link(language);
  const text = linkText[entry.id];
  return (
    <Link {...navLinkProps} {...target} onClick={onClick}>
      {text}
    </Link>
  );
}

/** In a compact nav the links become a menu, shown while `open`. */
function linksClassName(compact: boolean, open: boolean): string {
  if (!compact) return "site-nav__links";
  const openClass = open ? " site-nav__links--open" : "";
  return `site-nav__links site-nav__links--menu${openClass}`;
}

type SiteNavProps = { links: NavLink[]; children?: ReactNode };

/**
 * `links`, labeled from their features' text, in a row, or behind a menu
 * button when they don't fit. `children` sit after them, in the same row or
 * menu.
 */
export function SiteNav({
  links: entries,
  children,
}: SiteNavProps): ReactElement {
  const { label } = useNavigationContent();
  const { nav, links, compact } = useCompactNav();
  const { open, toggle, close } = useMenu();
  const linksClass = linksClassName(compact, open);

  const navLinks = entries.map((entry) => (
    <NavItem key={entry.id} entry={entry} onClick={close} />
  ));
  const navClass = compact ? "site-nav" : "site-nav site-nav--row";
  const menuHidden = compact && !open;

  return (
    <nav ref={nav} className={navClass} aria-label={label}>
      {compact && <MenuButton label={label} open={open} onToggle={toggle} />}
      <div ref={links} id={linksId} className={linksClass} inert={menuHidden}>
        {navLinks}
        {children}
      </div>
    </nav>
  );
}
