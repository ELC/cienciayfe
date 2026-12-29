import { Link } from "@tanstack/react-router";
import type { ReactElement, ReactNode } from "react";

import { type Language, useLanguage } from "@i18n";
import type { Reference } from "@reference";

import { useChronologyPage } from "../../hooks/index.js";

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

/** The source of the text: its number in the life's notes, linking to it. */
export type StoryNote = { reference: Reference; number: number };

type StoryProps = { text: string; note: StoryNote };

export function Story({ text, note }: StoryProps): ReactElement {
  const language = useLanguage();
  const { citeUrl } = useChronologyPage();
  return (
    <p className="story">
      {storyParts(text, language)}
      <sup className="story__note">
        <a
          className="story__source"
          href={citeUrl(note.reference)}
          target="_blank"
          rel="noreferrer"
          aria-label={note.reference.title}
        >
          {note.number}
        </a>
      </sup>
    </p>
  );
}
