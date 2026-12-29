import { type RefObject, useCallback, useState } from "react";

import { glideTo, prefersReducedMotion } from "../../hooks/index.js";
import { START, timeAt } from "../../layout/index.js";
import {
  type Panel,
  type Select,
  type Selection,
  SelectionKind,
} from "../index.js";

/** Share of the window height where the selected moment is placed. */
const READING_LINE = 0.35;

export type SelectionState = {
  selection: Selection | null;
  select: Select;
  panel: Panel;
  /** Slug of the life whose panel is open; the others are dimmed. */
  focus: string | null;
};

/** The docked timeline and the zoom it is drawn at. */
export type SelectionView = {
  timeline: RefObject<HTMLElement | null>;
  scale: number;
};

/** The year a selection sits at on the time axis. */
const yearOf = (selection: Selection): number =>
  selection.kind === SelectionKind.Life
    ? selection.cluster.year
    : (selection.events[0]?.start ?? START);

/** Scrolls so the selected moment sits at the reading line. */
function scrollToMoment(view: SelectionView, selection: Selection): void {
  const box = view.timeline.current
    ?.querySelector(".chart")
    ?.getBoundingClientRect();
  // Zoomed out until the whole chart fits the window: nothing to scroll to.
  if (!box || box.height <= window.innerHeight) return;
  const first = window.scrollY + box.top;
  const last = first + box.height - window.innerHeight;
  const at = first + timeAt(view.scale, yearOf(selection));
  // Within the timeline's own extent, so the docked panel is never pushed
  // out of the window by the end of its column.
  const wanted = at - window.innerHeight * READING_LINE;
  glideTo(Math.min(Math.max(wanted, first), Math.max(first, last)));
}

/** `view` is given when the panel is docked; selecting something scrolls the
 * page to the place it happened. */
export function useSelection(view: SelectionView | null): SelectionState {
  const [selection, setSelection] = useState<Selection | null>(null);
  const [closing, setClosing] = useState(false);
  /** Chosen while the open panel dissolves; it shows once that's done. */
  const [pending, setPending] = useState<Selection | null>(null);
  const onClose = useCallback((): void => {
    if (prefersReducedMotion()) setSelection(null);
    else setClosing(true);
  }, []);
  const onClosed = useCallback((): void => {
    setClosing(false);
    setSelection(pending);
    setPending(null);
  }, [pending]);
  const select = (next: Selection): void => {
    if (view && (selection?.id !== next.id || closing)) {
      scrollToMoment(view, next);
    }
    if (selection?.id === next.id && !closing) {
      onClose();
    } else if (selection && !prefersReducedMotion()) {
      setPending(next);
      setClosing(true);
    } else {
      setSelection(next);
    }
  };
  // While the panel dissolves into another life, the new one already has the
  // colour, so the lines never all light up in between.
  const target = pending ?? (closing ? null : selection);
  const focus = target?.kind === SelectionKind.Life ? target.person.slug : null;
  return { selection, select, focus, panel: { closing, onClose, onClosed } };
}
