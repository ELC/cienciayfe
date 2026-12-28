import { Link } from "@tanstack/react-router";
import { type ReactElement, useState } from "react";

import { type Language, languageLabel, saveLanguage, useLanguage } from "@i18n";

import { useLanguageContent } from "../../hooks/index.js";
import { useCountdown, useSuggestion } from "./hooks.js";

import "./LanguageSuggestion.scss";

const DISMISS_SECONDS = 15;

/**
 * Offers a first-time reader the page in their browser's language. Without
 * an answer it keeps the current language; the nav picker changes it later.
 */
export function LanguageSuggestion(): ReactElement | null {
  const page = useLanguage();
  const suggestion = useSuggestion(page);
  const { stay } = useLanguageContent().suggestion;
  const [answered, setAnswered] = useState(false);
  const open = suggestion !== null && !answered;
  const choose = (language: Language): void => {
    saveLanguage(language);
    setAnswered(true);
  };
  const left = useCountdown(open, DISMISS_SECONDS, () => choose(page));

  if (suggestion === null) {
    return null;
  }
  const { language: offeredLanguage } = suggestion;
  const offered = suggestion.text.suggestion;
  const className = open
    ? "language-suggestion language-suggestion--open"
    : "language-suggestion";

  return (
    <aside className={className} lang={offeredLanguage} inert={!open}>
      <p>{offered.prompt}</p>
      <div className="language-suggestion__actions">
        <Link
          to="./"
          params={(previous) => ({ ...previous, lang: offeredLanguage })}
          className="language-suggestion__switch"
          hrefLang={offeredLanguage}
          onClick={() => choose(offeredLanguage)}
        >
          {languageLabel(offeredLanguage)} · {offered.switchTo}
        </Link>
        <button
          type="button"
          className="language-suggestion__stay"
          lang={page}
          onClick={() => choose(page)}
        >
          {stay} ({left}s)
        </button>
      </div>
      <p className="language-suggestion__note">{offered.note}</p>
    </aside>
  );
}
