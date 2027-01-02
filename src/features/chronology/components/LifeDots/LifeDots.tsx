import type { ReactElement } from "react";

import type { Placed, Track } from "../../layout/index.js";
import { LifeDot, type Select, SelectionKind } from "../index.js";
import { type Dot, dotsOf } from "./dots.js";
import { useDotLabel } from "./hooks.js";

type DotHandlers = {
  onSelect: Select;
  /** Called with true while a circle is hovered or focused. */
  onHover: (hovered: boolean) => void;
  /** Another life is selected: show the circles faded. */
  dimmed: boolean;
};

type LifeDotsProps = { person: Placed; track: Track; on: DotHandlers };

type PersonDotProps = { dot: Dot; person: Placed; on: DotHandlers };

function PersonDot({ dot, person, on }: PersonDotProps): ReactElement {
  const { cluster } = dot;
  const size = cluster.events.length;
  const label = useDotLabel(person, size);
  const color = `var(--field-${person.field})`;
  const look = { style: dot.style, color, label, dimmed: on.dimmed };
  const id = `${person.slug}-${cluster.year}`;
  const select = (): void =>
    on.onSelect({ kind: SelectionKind.Life, id, person, cluster });
  const actions = { onSelect: select, onHover: on.onHover };
  const group = { size, merged: dot.merged };
  return <LifeDot look={look} group={group} on={actions} />;
}

export function LifeDots({ person, track, on }: LifeDotsProps): ReactElement {
  const buttons = dotsOf(person, track).map((dot) => (
    <PersonDot key={dot.key} dot={dot} person={person} on={on} />
  ));
  return <>{buttons}</>;
}
