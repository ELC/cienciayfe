import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { type ReactElement, useEffect } from "react";

import { languageLabel, languages, preferredLanguage } from "@i18n";

import { dictionaries } from "../data/index.js";

/**
 * Static hosting can't negotiate languages, so the browser picks: the
 * reader's saved choice, else the default. The links serve crawlers and
 * readers without JavaScript.
 */
function LanguageRedirect(): ReactElement {
  const navigate = useNavigate();
  useEffect(() => {
    const lang = preferredLanguage();
    void navigate({ to: "/$lang/", params: { lang }, replace: true });
  }, [navigate]);

  const links = languages.map((lang) => (
    <li key={lang}>
      <Link to="/$lang/" params={{ lang }} hrefLang={lang} lang={lang}>
        {languageLabel(lang)}
      </Link>
    </li>
  ));
  return <ul className="page">{links}</ul>;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: dictionaries.en.seo.siteName },
      { name: "robots", content: "noindex, noai, noimageai" },
    ],
  }),
  component: LanguageRedirect,
});
