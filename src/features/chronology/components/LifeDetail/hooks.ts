import { useState } from "react";

import type { LifeEvent } from "@scientist";

import type { LifeSelection } from "../index.js";

/** The moments a panel shows, and which one the clicked circle starts at. */
export type MomentList = {
  events: LifeEvent[];
  /** Every moment of the life, to reserve the tallest card's height. */
  all: LifeEvent[];
  focus: number;
  expanded: boolean;
  isAdded: (event: LifeEvent) => boolean;
};

export type Moments = { list: MomentList; expand: () => void };

/** The clicked circle's moments, until "see all" loads the whole life. */
export function useMoments(selection: LifeSelection): Moments {
  const { person, cluster } = selection;
  const [expanded, setExpanded] = useState(false);
  const all = [...person.events].sort((a, b) => a.year - b.year);
  const events = expanded ? all : cluster.events;
  const [first] = cluster.events;
  const list = {
    events,
    all,
    focus: first ? events.indexOf(first) : 0,
    expanded,
    isAdded: (event: LifeEvent): boolean =>
      expanded && !cluster.events.includes(event),
  };
  return { list, expand: () => setExpanded(true) };
}
