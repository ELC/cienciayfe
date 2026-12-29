import type { ReactElement } from "react";

import type { Placed, Track } from "../../layout/index.js";
import { type Select, SelectionKind } from "../index.js";
import { type Dot, dotsOf } from "./dots.js";

import { useChronologyPage } from "../../hooks/index.js";
import "./LifeDots.scss";

type DotHandlers = {
  onSelect: Select;
  /** Called with true while a circle is hovered or focused. */
  onHover: (hovered: boolean) => void;
  /** Another life is selected: show the circles faded. */
  dimmed: boolean;
};

type LifeDotsProps = { person: Placed; track: Track; on: DotHandlers };

export function LifeDots({ person, track, on }: LifeDotsProps): ReactElement {
  const { onSelect, onHover, dimmed } = on;
  const {
    text: { life: content },
  } = useChronologyPage();
  const borderColor = `var(--field-${person.field})`;
  const select =
    ({ cluster }: Dot) =>
    (): void =>
      onSelect({
        kind: SelectionKind.Life,
        id: `${person.slug}-${cluster.year}`,
        person,
        cluster,
      });
  const label = ({ cluster }: Dot): string => {
    const count = cluster.events.length;
    const word = count === 1 ? content.moment : content.moments;
    return `${person.name}: ${count} ${word}`;
  };
  const buttons = dotsOf(person, track).map((dot) => {
    const merged = dot.merged ? "life-dot--merged" : "";
    const className = `life-dot ${merged} ${dimmed ? "life-dot--dimmed" : ""}`;
    const size = dot.cluster.events.length;
    const background = size > 1 ? borderColor : undefined;
    return (
      <button
        key={dot.key}
        type="button"
        className={className}
        style={{ ...dot.style, borderColor, background }}
        tabIndex={dot.merged ? -1 : undefined}
        aria-hidden={dot.merged || undefined}
        aria-label={label(dot)}
        onClick={select(dot)}
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
        onFocus={() => onHover(true)}
        onBlur={() => onHover(false)}
      >
        {size > 1 && !dot.merged && (
          <span className="life-dot__count">{size}</span>
        )}
      </button>
    );
  });
  return <>{buttons}</>;
}
