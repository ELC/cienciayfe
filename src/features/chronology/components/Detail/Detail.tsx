import type { ReactElement } from "react";

import { prefersReducedMotion } from "../../hooks/index.js";
import { ChurchDetail, LifeDetail } from "../index.js";
import { useOutsideClose } from "./hooks.js";
import {
  DetailMode,
  type Panel,
  type Selection,
  SelectionKind,
} from "./selection.js";

import "./Detail.scss";

type DetailProps = { selection: Selection; mode: DetailMode; panel: Panel };

type DetailBodyProps = {
  selection: Selection;
  mode: DetailMode;
  onClose: () => void;
};

function DetailBody({
  selection,
  mode,
  onClose,
}: DetailBodyProps): ReactElement {
  if (selection.kind === SelectionKind.Life) {
    const carousel = mode === DetailMode.Sheet;
    return (
      <LifeDetail selection={selection} carousel={carousel} onClose={onClose} />
    );
  }
  const paged = mode === DetailMode.Drawer;
  return (
    <ChurchDetail events={selection.events} paged={paged} onClose={onClose} />
  );
}

/** A bottom sheet on phones, a drawer from the right on wider screens. */
export function Detail({ selection, mode, panel }: DetailProps): ReactElement {
  useOutsideClose(panel);
  const modifiers = [
    `detail--${mode}`,
    panel.closing ? "detail--closing" : "",
    prefersReducedMotion() ? "detail--still" : "",
  ];
  const className = ["detail", ...modifiers].join(" ");
  const onAnimationEnd = (): void => {
    if (panel.closing) panel.onClosed();
  };
  return (
    <div className={className} role="dialog" onAnimationEnd={onAnimationEnd}>
      <DetailBody selection={selection} mode={mode} onClose={panel.onClose} />
    </div>
  );
}
