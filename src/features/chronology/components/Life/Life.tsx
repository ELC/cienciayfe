import type { ReactElement } from "react";

import type { Placed, Track } from "../../layout/index.js";
import { LifeDots, type Select } from "../index.js";
import { barStyle, labelStyle, tailStyle } from "./styles.js";

import { useChronologyPage } from "../../hooks/index.js";
import "./Life.scss";

type LifeProps = { person: Placed; track: Track; onSelect: Select };

/** One scientist's bar, portrait, name and moment circles. */
export function Life({ person, track, onSelect }: LifeProps): ReactElement {
  const {
    text: {
      life: { posthumous },
    },
  } = useChronologyPage();
  const orientation = track.frame.horizontal ? "horizontal" : "vertical";
  const tail = tailStyle(person, track);
  return (
    <>
      <div
        className="life__bar"
        style={barStyle(person, track)}
        title={person.name}
      />
      {tail && (
        <div
          className={`life__tail life__tail--${orientation}`}
          style={tail}
          title={posthumous}
        />
      )}
      <div
        className={`life__label life__label--${orientation}`}
        style={labelStyle(person, track)}
      >
        <img className="life__portrait" src={person.portrait} alt="" />
        <span className="life__name">{person.short}</span>
      </div>
      <LifeDots person={person} track={track} onSelect={onSelect} />
    </>
  );
}
