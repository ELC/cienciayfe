import type { ReactElement } from "react";
import { createPortal } from "react-dom";

import type { Reference } from "@reference";

import { useDialog, useScientistPage } from "../../hooks/index.js";
import "./NoteSheet.scss";

type NoteSheetProps = { reference: Reference; number: number };
type SourceProps = { reference: Reference };

function Source({ reference }: SourceProps): ReactElement {
  const { citeUrl } = useScientistPage();
  const href = citeUrl(reference);
  return (
    <a
      className="note-sheet__link"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {reference.url} ↗
    </a>
  );
}

/** A tap opens the source as a sheet from the bottom, like the photos. */
export function NoteSheet({ reference, number }: NoteSheetProps): ReactElement {
  const {
    text: { closeGallery },
  } = useScientistPage();
  const dialog = useDialog();
  const sheet = (
    <dialog
      ref={dialog.ref}
      className="note-sheet"
      aria-label={reference.title}
      onClick={dialog.closeOnBackdrop}
    >
      <button
        type="button"
        className="note-sheet__close"
        onClick={dialog.close}
        aria-label={closeGallery}
      >
        ×
      </button>
      <p className="note-sheet__title">{reference.title}</p>
      <Source reference={reference} />
    </dialog>
  );
  const portal = createPortal(sheet, document.body);
  return (
    <sup className="note-sheet__anchor">
      <button
        type="button"
        className="note-sheet__number"
        onClick={dialog.open}
      >
        {number}
      </button>
      {portal}
    </sup>
  );
}
