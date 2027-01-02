import type { ReactElement } from "react";
import { Link, type NotFoundRouteProps } from "@tanstack/react-router";

import { isScientistContent } from "@content";
import { useLanguage } from "@i18n";

import "./page.scss";

/** `data` is the page's words: the route throws them with the not-found. */
export function ScientistNotFound({
  data,
}: NotFoundRouteProps): ReactElement | null {
  const language = useLanguage();
  if (!isScientistContent(data)) {
    return null;
  }
  const content = data;
  const params = { lang: language };
  return (
    <section className="page scientist-page">
      <h1 className="page__title">{content.notFound}</h1>
      <Link
        to="/$lang/catalog/"
        params={params}
        className="scientist-page__back"
      >
        {content.back}
      </Link>
    </section>
  );
}
