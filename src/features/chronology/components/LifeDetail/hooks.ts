import { useMemo } from "react";

import type { Reference } from "@reference";
import type { LifeEvent } from "@scientist";

import type { LifeSelection } from "../index.js";

/** Every moment of the life, and which one the clicked circle starts at. */
export type MomentList = {
  events: LifeEvent[];
  focus: number;
  /** The life's distinct sources in first-cited order, as on its page. */
  references: Reference[];
};

function distinct(references: Reference[]): Reference[] {
  return [...new Map(references.map((ref) => [ref.title, ref])).values()];
}

/** The whole life in order, opened at the clicked circle's first moment. */
export function useMoments(selection: LifeSelection): MomentList {
  const { person, cluster } = selection;
  return useMemo(() => {
    const events = [...person.events].sort((a, b) => a.year - b.year);
    const [first] = cluster.events;
    const cited = [person.lead, ...person.events.map((e) => e.reference)];
    return {
      events,
      focus: first ? events.indexOf(first) : 0,
      references: distinct(cited),
    };
  }, [person, cluster]);
}
