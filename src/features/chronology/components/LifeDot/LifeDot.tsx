import type { CSSProperties, ReactElement } from "react";

import { hiddenIf } from "@shared";

import "./LifeDot.scss";

type DotLook = {
  style: CSSProperties;
  color: string;
  label: string;
  /** Another life is selected: show the circle faded. */
  dimmed: boolean;
};

/** A circle's moments: how many it holds, and whether it's hidden under
 * the first of its cluster. */
type DotGroup = { size: number; merged: boolean };

type DotActions = {
  onSelect: () => void;
  /** Called with true while the circle is hovered or focused. */
  onHover: (hovered: boolean) => void;
};

type LifeDotProps = { look: DotLook; group: DotGroup; on: DotActions };

function dotClass(merged: boolean, dimmed: boolean): string {
  const mergedClass = merged ? " life-dot--merged" : "";
  const dimmedClass = dimmed ? " life-dot--dimmed" : "";
  return `life-dot${mergedClass}${dimmedClass}`;
}

export function LifeDot({ look, group, on }: LifeDotProps): ReactElement {
  const { size, merged } = group;
  const className = dotClass(merged, look.dimmed);
  const background = size > 1 ? look.color : undefined;
  const style = { ...look.style, borderColor: look.color, background };
  const hidden = hiddenIf(merged);
  const lift = (): void => on.onHover(true);
  const drop = (): void => on.onHover(false);
  const showCount = size > 1 && !merged;
  return (
    <button
      type="button"
      className={className}
      style={style}
      {...hidden}
      aria-label={look.label}
      onClick={on.onSelect}
      onMouseEnter={lift}
      onMouseLeave={drop}
      onFocus={lift}
      onBlur={drop}
    >
      {showCount && <span className="life-dot__count">{size}</span>}
    </button>
  );
}
