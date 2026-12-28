import type { CSSProperties, ReactElement } from "react";

import type { LifeEvent } from "@scientist";

import type { MomentList } from "../index.js";

import "./MomentDots.scss";

/** Delay between dots appearing, outwards from the clicked circle's. */
const STAGGER_MS = 35;

type Dot = { key: string; className: string; style: CSSProperties };

type MomentDotsProps = { list: MomentList; slide: number };

type DotOf = (event: LifeEvent, index: number) => Dot;

function dotOf(list: MomentList, slide: number): DotOf {
  return (event: LifeEvent, index: number): Dot => {
    const delay = Math.abs(index - list.focus) * STAGGER_MS;
    const className = [
      "moment-dots__dot",
      index === slide ? "moment-dots__dot--active" : "",
      list.isAdded(event) ? "moment-dots__dot--added" : "",
    ].join(" ");
    const style = { "--delay": `${delay}ms` } as CSSProperties;
    return { key: `${event.year}-${event.title}`, className, style };
  };
}

/** One dot per slide; the row keeps its height when there is only one. */
export function MomentDots({ list, slide }: MomentDotsProps): ReactElement {
  const events = list.events.length > 1 ? list.events : [];
  const dots = events.map(dotOf(list, slide));
  return (
    <div className="moment-dots" aria-hidden="true">
      {dots.map(({ key, className, style }) => (
        <span key={key} className={className} style={style} />
      ))}
    </div>
  );
}
