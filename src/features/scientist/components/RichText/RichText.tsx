import type { ReactElement, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useLanguage } from "@i18n";
import { mentionPattern } from "@scientist";

import "./RichText.scss";

type RichTextProps = { text: string };

type TextPieceProps = { part: string; keyword: boolean };

function TextPiece({ part, keyword }: TextPieceProps): ReactElement {
  if (!keyword) return <>{part}</>;
  return <span className="rich-text__keyword">{part}</span>;
}

/** Splits `*keyword*` markers into accent spans; odd parts are the keywords. */
function keywordParts(text: string, prefix: string): ReactNode[] {
  const pieces = text.split(/\*(.+?)\*/).map((part, index) => ({
    key: `${prefix}-${index}`,
    part,
    keyword: index % 2 === 1,
  }));
  return pieces.map(({ key, ...piece }) => <TextPiece key={key} {...piece} />);
}

type MentionProps = { name: string; slug: string };

function Mention({ name, slug }: MentionProps): ReactElement {
  const language = useLanguage();
  const params = { lang: language, slug };
  return (
    <Link
      className="rich-text__mention"
      to="/$lang/catalog/$slug/"
      params={params}
    >
      {name}
    </Link>
  );
}

/** Renders `[Name](slug)` as scientist links, `*keywords*` in accent. */
export function RichText({ text }: RichTextProps): ReactElement {
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(mentionPattern)) {
    const [whole, name, slug] = match;
    parts.push(...keywordParts(text.slice(cursor, match.index), `t${cursor}`));
    const key = `m${match.index}`;
    parts.push(<Mention key={key} name={name} slug={slug} />);
    cursor = match.index + whole.length;
  }
  parts.push(...keywordParts(text.slice(cursor), `t${cursor}`));
  return <>{parts}</>;
}
