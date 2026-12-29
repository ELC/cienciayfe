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
  const body =
    selection.kind === SelectionKind.Life ? (
      <LifeDetail
        selection={selection}
        carousel={mode === DetailMode.Sheet}
        onClose={panel.onClose}
      />
    ) : (
      <ChurchDetail
        events={selection.events}
        paged={mode === DetailMode.Drawer}
        onClose={panel.onClose}
      />
    );
  return (
    <div className={className} role="dialog" onAnimationEnd={onAnimationEnd}>
      {body}
    </div>
  );
}
