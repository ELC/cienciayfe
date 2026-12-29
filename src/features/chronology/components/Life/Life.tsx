import { type ReactElement, useState } from "react";

import type { Placed, Track } from "../../layout/index.js";
import { LifeDots, type Select } from "../index.js";
import { barStyle, labelStyle, tailStyle } from "./styles.js";

import { useChronologyPage } from "../../hooks/index.js";
import "./Life.scss";

/** `dimmed`: another life is selected, so this one fades to grey. */
type LifeState = { onSelect: Select; dimmed: boolean };

type LifeProps = { person: Placed; track: Track; state: LifeState };

/** One scientist's bar, portrait, name and moment circles. */
export function Life({ person, track, state }: LifeProps): ReactElement {
  const { onSelect, dimmed } = state;
  const {
    text: {
      life: { posthumous },
    },
  } = useChronologyPage();
  const [lifted, setLifted] = useState(false);
  const lift = lifted ? "life__label--lifted" : "";
  const dim = (block: string): string =>
    dimmed ? `life__${block}--dimmed` : "";
  const labelClass = `life__label ${lift}`;
  const tail = tailStyle(person, track);
  return (
    <>
      <div
        className={`life__bar ${dim("bar")}`}
        style={barStyle(person, track)}
        title={person.name}
      />
      {tail && (
        <div
          className={`life__tail ${dim("tail")}`}
          style={tail}
          title={posthumous}
        />
      )}
      <div
        className={`${labelClass} ${dim("label")}`}
        style={labelStyle(person, track)}
      >
        <img className="life__portrait" src={person.portrait} alt="" />
        <span className="life__name">{person.short}</span>
      </div>
      <LifeDots
        person={person}
        track={track}
        on={{ onSelect, onHover: setLifted, dimmed }}
      />
    </>
  );
}
