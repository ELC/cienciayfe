import type { CSSProperties, ReactElement } from "react";
import type { StoryMoment } from "@scientist";

import { Note, RichText } from "../index.js";

import "./StoryMoments.scss";

type StoryMomentsProps = {
  moments: StoryMoment[];
  noteOf: (moment: StoryMoment) => number;
};

function momentStyle(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}

type MomentSectionProps = {
  moment: StoryMoment;
  index: number;
  number: number;
};

function MomentSection({
  moment,
  index,
  number,
}: MomentSectionProps): ReactElement {
  const style = momentStyle(index);
  return (
    <section className="story-moments__moment" style={style}>
      <p className="story-moments__story">
        <RichText text={moment.story} />
        <Note reference={moment.reference} number={number} />
      </p>
    </section>
  );
}

/** Moment `--i` shows while timeline event `--i` is centered. */
export function StoryMoments({
  moments,
  noteOf,
}: StoryMomentsProps): ReactElement {
  const countStyle = { "--n": Math.max(moments.length, 2) } as CSSProperties;
  const items = moments.map((moment, index) => (
    <MomentSection
      key={moment.story}
      moment={moment}
      index={index}
      number={noteOf(moment)}
    />
  ));
  return (
    <div className="story-moments" style={countStyle}>
      <div className="story-moments__stage">{items}</div>
    </div>
  );
}
