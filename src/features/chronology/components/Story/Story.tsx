import { Link } from "@tanstack/react-router";
import type { ReactElement, ReactNode } from "react";

import { useLanguage } from "@i18n";
import type { Reference } from "@reference";

import { useChronologyPage } from "../../hooks/index.js";

import "./Story.scss";

const token = /\[(.+?)\]\(([a-z0-9-]+)\)|\*(.+?)\*/g;

type StoryTokenProps = { match: RegExpExecArray };

function StoryToken({ match }: StoryTokenProps): ReactElement {
  const language = useLanguage();
  const [, name, slug, accent] = match;
  if (slug === undefined) {
    return <em className="story__accent">{accent}</em>;
  }
  const params = { lang: language, slug };
  return (
    <Link to="/$lang/catalog/$slug/" params={params}>
      {name}
    </Link>
  );
}

/** `[Name](slug)` becomes a link to that scientist, `*word*` an accent. */
function storyParts(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(token)) {
    parts.push(text.slice(last, match.index));
    parts.push(<StoryToken key={match.index} match={match} />);
    last = match.index + match[0].length;
  }
  parts.push(text.slice(last));
  return parts;
}

/** The source of the text: its number in the life's notes, linking to it. */
export type StoryNote = { reference: Reference; number: number };

type StoryProps = { text: string; note: StoryNote };

export function Story({ text, note }: StoryProps): ReactElement {
  const { citeUrl } = useChronologyPage();
  const parts = storyParts(text);
  const sourceUrl = citeUrl(note.reference);
  return (
    <p className="story">
      {parts}
      <sup className="story__note">
        <a
          className="story__source"
          href={sourceUrl}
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
