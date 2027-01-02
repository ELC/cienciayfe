import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { type ReactElement, useEffect } from "react";

import {
  type Language,
  languageLabel,
  languages,
  preferredLanguage,
} from "@i18n";
import { siteName } from "@shared";

type LanguageLinkProps = { lang: Language };

function LanguageLink({ lang }: LanguageLinkProps): ReactElement {
  const params = { lang };
  const label = languageLabel(lang);
  return (
    <li>
      <Link to="/$lang/" params={params} hrefLang={lang} lang={lang}>
        {label}
      </Link>
    </li>
  );
}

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
    <LanguageLink key={lang} lang={lang} />
  ));
  return <ul className="page">{links}</ul>;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: siteName },
      { name: "robots", content: "noindex, noai, noimageai" },
    ],
  }),
  component: LanguageRedirect,
});
