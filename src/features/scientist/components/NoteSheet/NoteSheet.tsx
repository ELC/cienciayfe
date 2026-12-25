import { type MouseEvent, type ReactElement, useRef } from "react";
import { createPortal } from "react-dom";

import type { Reference } from "@shared";

import { citationUrl, scientistContent } from "../../data/index.js";

import "./NoteSheet.scss";

type NoteSheetProps = { reference: Reference; number: number };
type SourceProps = { reference: Reference };

function Source({ reference }: SourceProps): ReactElement {
  return (
    <a
      className="note-sheet__link"
      href={citationUrl(reference)}
      target="_blank"
      rel="noreferrer"
    >
      {reference.url} ↗
    </a>
  );
}

/** A tap opens the source as a sheet from the bottom, like the photos. */
export function NoteSheet({ reference, number }: NoteSheetProps): ReactElement {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = (): void => dialog.current?.showModal();
  const close = (): void => dialog.current?.close();
  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>): void => {
    if (event.target === dialog.current) close();
  };
  const sheet = (
    <dialog
      ref={dialog}
      className="note-sheet"
      aria-label={reference.title}
      onClick={closeOnBackdrop}
    >
      <button
        type="button"
        className="note-sheet__close"
        onClick={close}
        aria-label={scientistContent.closeGallery}
      >
        ×
      </button>
      <p className="note-sheet__title">{reference.title}</p>
      <Source reference={reference} />
    </dialog>
  );
  return (
    <sup className="note-sheet__anchor">
      <button type="button" className="note-sheet__number" onClick={open}>
        {number}
      </button>
      {createPortal(sheet, document.body)}
    </sup>
  );
}
