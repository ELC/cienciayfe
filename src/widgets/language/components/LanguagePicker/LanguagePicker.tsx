import { Link } from "@tanstack/react-router";
import type { ReactElement } from "react";

import {
  type Language,
  languageLabel,
  languageNames,
  languages,
  saveLanguage,
  useLanguage,
  withLanguage,
} from "@i18n";

import { useLanguageContent } from "../../hooks/index.js";
import { usePickerMenu } from "./hooks.js";

import "./LanguagePicker.scss";

type LanguageMenuProps = { current: Language; onPick: () => void };

type LanguageItemProps = {
  lang: Language;
  current: Language;
  onPick: () => void;
};

/** A link to the current page in `lang`, remembered once picked. */
function LanguageItem({
  lang,
  current,
  onPick,
}: LanguageItemProps): ReactElement {
  const pick = (): void => {
    saveLanguage(lang);
    onPick();
  };
  const isCurrent = lang === current;
  const currentClass = isCurrent ? " language-picker__link--current" : "";
  const className = `language-picker__link${currentClass}`;
  const ariaCurrent = isCurrent ? "true" : undefined;
  const params = withLanguage(lang);
  const text = languageLabel(lang);
  return (
    <li>
      <Link
        to="./"
        params={params}
        className={className}
        hrefLang={lang}
        lang={lang}
        aria-current={ariaCurrent}
        onClick={pick}
      >
        {text}
      </Link>
    </li>
  );
}

/** One link per language, pointing at the current page in that language. */
function LanguageMenu({ current, onPick }: LanguageMenuProps): ReactElement {
  const items = languages.map((lang) => (
    <LanguageItem key={lang} lang={lang} current={current} onPick={onPick} />
  ));
  return (
    <ul id="language-picker-menu" className="language-picker__menu">
      {items}
    </ul>
  );
}

/** Switches the current page's language prefix and remembers the choice. */
export function LanguagePicker(): ReactElement {
  const current = useLanguage();
  const { label } = useLanguageContent();
  const picker = usePickerMenu();
  const buttonLabel = `${label}: ${languageNames[current]}`;
  const code = current.toUpperCase();
  const { open } = picker;

  return (
    <div ref={picker.container} className="language-picker">
      <button
        type="button"
        className="language-picker__button"
        aria-label={buttonLabel}
        aria-expanded={picker.open}
        aria-controls="language-picker-menu"
        onClick={picker.toggle}
      >
        🌐 {code} ▾
      </button>
      {open && <LanguageMenu current={current} onPick={picker.close} />}
    </div>
  );
}
