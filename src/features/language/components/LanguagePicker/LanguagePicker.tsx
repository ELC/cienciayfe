import { Link } from "@tanstack/react-router";
import { type ReactElement, useCallback, useRef, useState } from "react";

import {
  type Language,
  languageLabel,
  languageNames,
  languages,
  saveLanguage,
  useLanguage,
} from "@i18n";

import { useLanguageContent } from "../../hooks/index.js";
import { useDismiss } from "./hooks.js";

import "./LanguagePicker.scss";

type LanguagePickerProps = { onPick: () => void };

type LanguageItemsProps = { current: Language; onPick: () => void };

/** One link per language, pointing at the current page in that language. */
function LanguageItems({ current, onPick }: LanguageItemsProps): ReactElement {
  const items = languages.map((lang) => {
    const pick = (): void => {
      saveLanguage(lang);
      onPick();
    };
    const currentClass =
      lang === current ? " language-picker__link--current" : "";
    return (
      <li key={lang}>
        <Link
          to="./"
          params={(previous) => ({ ...previous, lang })}
          className={`language-picker__link${currentClass}`}
          hrefLang={lang}
          lang={lang}
          aria-current={lang === current ? "true" : undefined}
          onClick={pick}
        >
          {languageLabel(lang)}
        </Link>
      </li>
    );
  });
  return <>{items}</>;
}

/** Switches the current page's language prefix and remembers the choice. */
export function LanguagePicker({ onPick }: LanguagePickerProps): ReactElement {
  const current = useLanguage();
  const { label } = useLanguageContent();
  const container = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(container, open, close);

  const pick = (): void => {
    close();
    onPick();
  };
  const menu = open ? (
    <ul id="language-picker-menu" className="language-picker__menu">
      <LanguageItems current={current} onPick={pick} />
    </ul>
  ) : null;

  return (
    <div ref={container} className="language-picker">
      <button
        type="button"
        className="language-picker__button"
        aria-label={`${label}: ${languageNames[current]}`}
        aria-expanded={open}
        aria-controls="language-picker-menu"
        onClick={() => setOpen(!open)}
      >
        🌐 {current.toUpperCase()} ▾
      </button>
      {menu}
    </div>
  );
}
