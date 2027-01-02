import { type ReactElement, useId, useRef } from "react";

import type { Reference } from "@reference";

import { useScientistPage } from "../../hooks/index.js";

import { usePinned } from "./hooks.js";

import "./Note.scss";

type NoteProps = { reference: Reference; number: number };
type NoteTipProps = { reference: Reference; id: string };

function NoteTip({ reference, id }: NoteTipProps): ReactElement {
  const { citeUrl } = useScientistPage();
  const title = <span className="note__title">{reference.title}</span>;
  const href = citeUrl(reference);
  return (
    <a
      className="note__tip"
      role="tooltip"
      id={id}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {title}
      <span className="note__status">{reference.url}</span>
    </a>
  );
}

type NoteNumberProps = { reference: Reference; number: number; id: string };

function NoteNumber({ reference, number, id }: NoteNumberProps): ReactElement {
  const { citeUrl } = useScientistPage();
  const href = citeUrl(reference);
  return (
    <a
      className="note__number"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-describedby={id}
    >
      {number}
    </a>
  );
}

/** The card hangs below the number, across the nearest positioned block. */
export function Note({ reference, number }: NoteProps): ReactElement {
  const note = useRef<HTMLElement>(null);
  const id = useId();
  const [pinned, pin] = usePinned(note);
  const noteClass = pinned ? "note note--pinned" : "note";
  return (
    <sup ref={note} className={noteClass} onMouseEnter={pin} onFocus={pin}>
      <NoteNumber reference={reference} number={number} id={id} />
      <NoteTip reference={reference} id={id} />
    </sup>
  );
}
