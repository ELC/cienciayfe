import type { CSSProperties } from "react";

import {
  boxStyle,
  lastYear,
  lifeCentre,
  type Placed,
  portraitSize,
  timeAt,
  type Track,
} from "../../layout/index.js";

export const fieldColor = (person: Placed): string =>
  `var(--field-${person.field})`;

export function barStyle(person: Placed, track: Track): CSSProperties {
  const { scale } = track.frame;
  const box = {
    time: timeAt(scale, person.born),
    cross: lifeCentre(track) - 3,
    length: (person.died - person.born) * scale,
    size: 6,
  };
  return { ...boxStyle(box), background: fieldColor(person) };
}

/** Dashed line from death to the last posthumous event, if any. */
export function tailStyle(person: Placed, track: Track): CSSProperties | null {
  const { scale } = track.frame;
  const end = lastYear(person);
  if (end <= person.died) return null;
  const box = {
    time: timeAt(scale, person.died),
    cross: lifeCentre(track) - 1,
    length: (end - person.died) * scale,
    size: 2,
  };
  return { ...boxStyle(box), color: fieldColor(person) };
}

/** The portrait on the birth circle; the name sits above it. */
export function labelStyle(person: Placed, track: Track): CSSProperties {
  const portrait = portraitSize(track);
  const box = {
    time: timeAt(track.frame.scale, person.born) - portrait / 2,
    cross: lifeCentre(track) - portrait / 2,
    length: portrait,
    size: portrait,
  };
  return {
    ...boxStyle(box),
    "--portrait": `${portrait}px`,
    "--field": fieldColor(person),
    "--name-row": person.label.row,
    "--name-shift": `${person.label.shift}px`,
  } as CSSProperties;
}
