import type { ReactElement, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useLanguage } from "@i18n";
import { mentionPattern } from "@scientist";

import "./RichText.scss";

type RichTextProps = { text: string };

/** Splits `*keyword*` markers into accent spans; odd parts are the keywords. */
function keywordParts(text: string, prefix: string): ReactNode[] {
  return text.split(/\*(.+?)\*/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={`${prefix}-${index}`} className="rich-text__keyword">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** Renders `[Name](slug)` as scientist links, `*keywords*` in accent. */
export function RichText({ text }: RichTextProps): ReactElement {
  const language = useLanguage();
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(mentionPattern)) {
    const [whole, name, slug] = match;
    parts.push(...keywordParts(text.slice(cursor, match.index), `t${cursor}`));
    parts.push(
      <Link
        key={`m${match.index}`}
        className="rich-text__mention"
        to="/$lang/catalog/$slug/"
        params={{ lang: language, slug }}
      >
        {name}
      </Link>,
    );
    cursor = match.index + whole.length;
  }
  parts.push(...keywordParts(text.slice(cursor), `t${cursor}`));
  return <>{parts}</>;
}
