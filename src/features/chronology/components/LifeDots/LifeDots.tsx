import type { ReactElement } from "react";

import type { Placed, Track } from "../../layout/index.js";
import { type Select, SelectionKind } from "../index.js";
import { type Dot, dotsOf } from "./dots.js";

import { useChronologyPage } from "../../hooks/index.js";
import "./LifeDots.scss";

type LifeDotsProps = { person: Placed; track: Track; onSelect: Select };

export function LifeDots({
  person,
  track,
  onSelect,
}: LifeDotsProps): ReactElement {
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
    const className = `life-dot ${dot.merged ? "life-dot--merged" : ""}`;
    return (
      <button
        key={dot.key}
        type="button"
        className={className}
        style={{ ...dot.style, borderColor }}
        tabIndex={dot.merged ? -1 : undefined}
        aria-hidden={dot.merged || undefined}
        aria-label={label(dot)}
        onClick={select(dot)}
      />
    );
  });
  return <>{buttons}</>;
}
