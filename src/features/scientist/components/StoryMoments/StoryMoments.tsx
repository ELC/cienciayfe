import type { CSSProperties, ReactElement } from "react";

import type { StoryMoment } from "../../data/index.js";
import { Note, RichText } from "../index.js";

import "./StoryMoments.scss";

type StoryMomentsProps = {
  moments: StoryMoment[];
  noteOf: (moment: StoryMoment) => number;
};

function momentStyle(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}

/** Moment `--i` shows while timeline event `--i` is centered. */
export function StoryMoments({
  moments,
  noteOf,
}: StoryMomentsProps): ReactElement {
  const countStyle = { "--n": Math.max(moments.length, 2) } as CSSProperties;
  const items = moments.map((moment, index) => (
    <section
      key={`${index}-${moment.story}`}
      className="story-moments__moment"
      style={momentStyle(index)}
    >
      <p className="story-moments__story">
        <RichText text={moment.story} />
        <Note reference={moment.reference} number={noteOf(moment)} />
      </p>
    </section>
  ));
  return (
    <div className="story-moments" style={countStyle}>
      <div className="story-moments__stage">{items}</div>
    </div>
  );
}
