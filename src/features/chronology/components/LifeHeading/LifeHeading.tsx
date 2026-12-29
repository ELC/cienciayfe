import { Link } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { useLanguage } from "@i18n";

import type { LifeSelection } from "../index.js";

import { useChronologyPage } from "../../hooks/index.js";

type LifeHeadingProps = { selection: LifeSelection };

/** The name, lifespan and a link to the full story. Styled by the
 * `life-detail` block it sits in. */
export function LifeHeading({ selection }: LifeHeadingProps): ReactElement {
  const { person } = selection;
  const { text } = useChronologyPage();
  const params = { lang: useLanguage(), slug: person.slug };
  return (
    <div className="life-detail__heading">
      <p className="life-detail__title">
        <Link
          className="life-detail__name"
          to="/$lang/catalog/$slug/"
          params={params}
        >
          {person.name}
        </Link>
      </p>
      <p className="life-detail__sub">
        {person.born}–{person.died}
      </p>
      <Link
        className="life-detail__story"
        to="/$lang/catalog/$slug/"
        params={params}
      >
        {text.life.fullStory}
      </Link>
    </div>
  );
}
