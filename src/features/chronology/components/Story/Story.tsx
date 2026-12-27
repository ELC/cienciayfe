import { Link } from "@tanstack/react-router";
import type { ReactElement, ReactNode } from "react";

import { type Language, useLanguage } from "@i18n";

import "./Story.scss";

const token = /\[(.+?)\]\(([a-z0-9-]+)\)|\*(.+?)\*/g;

/** `[Name](slug)` becomes a link to that scientist, `*word*` an accent. */
function storyParts(text: string, language: Language): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(token)) {
    const [whole, name, slug, accent] = match;
    parts.push(text.slice(last, match.index));
    parts.push(
      slug ? (
        <Link
          key={match.index}
          to="/$lang/catalog/$slug/"
          params={{ lang: language, slug }}
        >
          {name}
        </Link>
      ) : (
        <em key={match.index} className="story__accent">
          {accent}
        </em>
      ),
    );
    last = match.index + whole.length;
  }
  parts.push(text.slice(last));
  return parts;
}

type StoryProps = { text: string };

export function Story({ text }: StoryProps): ReactElement {
  const language = useLanguage();
  return <p className="story">{storyParts(text, language)}</p>;
}
