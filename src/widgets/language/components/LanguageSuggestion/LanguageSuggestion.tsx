import { Link } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { type Language, languageLabel, useLanguage, withLanguage } from "@i18n";

import { useLanguageContent } from "../../hooks/index.js";
import { useOfferedLanguage } from "./hooks.js";

import "./LanguageSuggestion.scss";

type Offer = { language: Language; switchTo: string };

/** The page's language, kept when the countdown's `left` seconds run out. */
type Stay = { page: Language; left: number };

type ActionsProps = {
  offer: Offer;
  stay: Stay;
  onChoose: (language: Language) => void;
};

function SuggestionActions({
  offer,
  stay,
  onChoose,
}: ActionsProps): ReactElement {
  const { stay: stayLabel } = useLanguageContent().suggestion;
  const params = withLanguage(offer.language);
  const switchLanguage = (): void => onChoose(offer.language);
  const stayOnPage = (): void => onChoose(stay.page);
  const offeredLabel = languageLabel(offer.language);
  return (
    <div className="language-suggestion__actions">
      <Link
        to="./"
        params={params}
        className="language-suggestion__switch"
        hrefLang={offer.language}
        onClick={switchLanguage}
      >
        {offeredLabel} · {offer.switchTo}
      </Link>
      <button
        type="button"
        className="language-suggestion__stay"
        lang={stay.page}
        onClick={stayOnPage}
      >
        {stayLabel} ({stay.left}s)
      </button>
    </div>
  );
}

/**
 * Offers a first-time reader the page in their browser's language. Without
 * an answer it keeps the current language; the nav picker changes it later.
 */
export function LanguageSuggestion(): ReactElement | null {
  const page = useLanguage();
  const { suggestion, open, ...answer } = useOfferedLanguage(page);

  if (suggestion === null) {
    return null;
  }
  const offered = suggestion.text.suggestion;
  const offer = { language: suggestion.language, switchTo: offered.switchTo };
  const stay = { page, left: answer.left };
  const className = open
    ? "language-suggestion language-suggestion--open"
    : "language-suggestion";
  const closed = !open;

  return (
    <aside className={className} lang={offer.language} inert={closed}>
      <p>{offered.prompt}</p>
      <SuggestionActions offer={offer} stay={stay} onChoose={answer.choose} />
      <p className="language-suggestion__note">{offered.note}</p>
    </aside>
  );
}
