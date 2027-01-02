import { type ReactElement, useState } from "react";

import type { Placed, Track } from "../../layout/index.js";
import { LifeDots, type Select } from "../index.js";
import { barStyle, labelStyle, tailStyle } from "./styles.js";

import { useChronologyPage } from "../../hooks/index.js";
import "./Life.scss";

/** `dimmed`: another life is selected, so this one fades to grey. */
type LifeState = { onSelect: Select; dimmed: boolean };

type LifeProps = { person: Placed; track: Track; state: LifeState };

const dimClass = (block: string, dimmed: boolean): string =>
  dimmed ? ` life__${block}--dimmed` : "";

/**
 * One scientist's bar, portrait, name and moment circles, and a dashed tail
 * past death to the last posthumous moment, if any. The name rises while one
 * of the life's circles is hovered.
 */
export function Life({ person, track, state }: LifeProps): ReactElement {
  const { onSelect, dimmed } = state;
  const [lifted, setLifted] = useState(false);
  const { posthumous } = useChronologyPage().text.life;
  const barClassName = `life__bar${dimClass("bar", dimmed)}`;
  const tail = tailStyle(person, track);
  const tailClassName = `life__tail${dimClass("tail", dimmed)}`;
  const lift = lifted ? " life__label--lifted" : "";
  const labelClassName = `life__label${lift}${dimClass("label", dimmed)}`;
  const dotHandlers = { onSelect, onHover: setLifted, dimmed };
  return (
    <>
      <div
        className={barClassName}
        style={barStyle(person, track)}
        title={person.name}
      />
      {tail && (
        <div className={tailClassName} style={tail} title={posthumous} />
      )}
      <div className={labelClassName} style={labelStyle(person, track)}>
        <img className="life__portrait" src={person.portrait} alt="" />
        <span className="life__name">{person.short}</span>
      </div>
      <LifeDots person={person} track={track} on={dotHandlers} />
    </>
  );
}
