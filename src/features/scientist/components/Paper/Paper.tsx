import { type ReactElement, type ReactNode, useRef } from "react";

import type { Reference } from "@reference";
import {
  fieldColorStyle,
  formatLifespan,
  type Scientist,
  type Detail,
} from "@scientist";

import {
  smoothJump,
  useFragmentSync,
  useScientistPage,
  useTimelineKeys,
} from "../../hooks/index.js";
import { epilogueAnchor, PaperAppendix, ScientistNeighbors } from "../index.js";

import { useSingleColumn } from "./hooks.js";

import "./Paper.scss";

type PaperProps = {
  scientist: Scientist;
  detail: Detail;
  slots: PaperSlots;
};
type PaperSlots = {
  timelineColumn: ReactNode;
  storyColumn: ReactNode;
  /** Replaces both columns once the grid fits only one. */
  carousel: ReactNode;
  /** Numbered first, so the story can cite them as `#ref-N`. */
  storyReferences: Reference[];
  bylineSuffix: ReactNode;
  epilogue: ReactNode;
};
type PaperHeaderProps = { scientist: Scientist; bylineSuffix: ReactNode };

function PaperHeader({
  scientist,
  bylineSuffix,
}: PaperHeaderProps): ReactElement {
  const { text, labels } = useScientistPage();
  const { appendix } = text;
  const field = labels.fields[scientist.personal.field];
  const byline = `${formatLifespan(scientist)} · ${field}`;
  const jumpHref = `#${epilogueAnchor}`;
  return (
    <>
      <img
        className="paper__portrait"
        src={scientist.personal.portrait.src}
        alt={scientist.personal.portrait.alt}
      />
      <header className="paper__header">
        <h1 className="page__title paper__title">{scientist.personal.name}</h1>
        <p className="paper__byline">
          {byline} · {bylineSuffix}
        </p>
        <p className="paper__abstract">{scientist.personal.hook}</p>
        <a className="paper__jump" href={jumpHref} onClick={smoothJump}>
          {appendix.jump}
        </a>
      </header>
    </>
  );
}

type PaperBodyProps = { single: boolean; slots: PaperProps["slots"] };

function PaperBody({ single, slots }: PaperBodyProps): ReactElement {
  if (single) return <>{slots.carousel}</>;
  return (
    <>
      {slots.timelineColumn}
      {slots.storyColumn}
    </>
  );
}

export function Paper({ scientist, detail, slots }: PaperProps): ReactElement {
  useFragmentSync();
  useTimelineKeys();
  const columns = useRef<HTMLDivElement>(null);
  const single = useSingleColumn(columns);
  const columnsClass = single
    ? "paper__columns paper__columns--carousel"
    : "paper__columns";
  const fieldStyle = fieldColorStyle(scientist.personal.field);
  return (
    <article className="page page--wide paper" style={fieldStyle}>
      <PaperHeader scientist={scientist} bylineSuffix={slots.bylineSuffix} />
      <div ref={columns} className={columnsClass}>
        <PaperBody single={single} slots={slots} />
      </div>
      {slots.epilogue}
      <PaperAppendix detail={detail} storyReferences={slots.storyReferences} />
      <ScientistNeighbors />
    </article>
  );
}
