import { type ReactElement, type ReactNode, useRef } from "react";

import { useLocalized } from "@i18n";
import {
  fieldLabels,
  fieldColorStyle,
  formatLifespan,
  type Reference,
  type Scientist,
  type Detail,
} from "@shared";

import {
  smoothJump,
  useFragmentSync,
  useTimelineKeys,
  useScientistContent,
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
  const { appendix } = useScientistContent();
  const field = useLocalized(fieldLabels)[scientist.personal.field];
  const byline = `${formatLifespan(scientist)} · ${field}`;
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
        <a
          className="paper__jump"
          href={`#${epilogueAnchor}`}
          onClick={smoothJump}
        >
          {appendix.jump}
        </a>
      </header>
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
  const content = single ? (
    slots.carousel
  ) : (
    <>
      {slots.timelineColumn}
      {slots.storyColumn}
    </>
  );
  return (
    <article
      className="page page--wide paper"
      style={fieldColorStyle(scientist.personal.field)}
    >
      <PaperHeader scientist={scientist} bylineSuffix={slots.bylineSuffix} />
      <div ref={columns} className={columnsClass}>
        {content}
      </div>
      {slots.epilogue}
      <PaperAppendix detail={detail} storyReferences={slots.storyReferences} />
      <ScientistNeighbors scientist={scientist} />
    </article>
  );
}
