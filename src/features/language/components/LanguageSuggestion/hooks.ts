import { useEffect, useRef, useState } from "react";

import { type LanguageContent, loadText } from "@content";
import {
  browserLanguage,
  type Language,
  saveLanguage,
  savedLanguage,
} from "@i18n";

/** A language to offer, with the words to offer it in. */
export type Suggestion = { language: Language; text: LanguageContent };

/**
 * The language to offer a first-time reader, once per visit. A browser
 * that already matches the page counts as a choice and is saved silently.
 */
export function useSuggestion(page: Language): Suggestion | null {
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const decided = useRef(false);

  useEffect(() => {
    if (decided.current) {
      return;
    }
    decided.current = true;
    if (savedLanguage() !== null) {
      return;
    }
    const preferred = browserLanguage();
    if (preferred === page) {
      saveLanguage(page);
    } else {
      void loadText("language", preferred).then((text) =>
        setSuggestion({ language: preferred, text }),
      );
    }
  }, [page]);

  return suggestion;
}

/** Seconds left while `active`; calls `onDone` when it reaches zero. */
export function useCountdown(
  active: boolean,
  seconds: number,
  onDone: () => void,
): number {
  const [left, setLeft] = useState(seconds);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });

  useEffect(() => {
    if (!active) {
      setLeft(seconds);
      return;
    }
    if (left <= 0) {
      done.current();
      return;
    }
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
  }, [active, left, seconds]);
  return left;
}
