import type { ChurchEvent } from "@church";

import { GROUP_PX } from "./constants.js";

/**
 * A church milestone and the group it belongs to. Only one event of a group
 * shows (`merged` hides the rest), so zooming in pulls a group apart.
 */
export type Grouped = {
  event: ChurchEvent;
  group: ChurchEvent[];
  merged: boolean;
};

/**
 * Whether `event` starts within the group's reach: close to its first event,
 * or anywhere inside the years of a spanning event it holds.
 */
function joins(
  event: ChurchEvent,
  group: ChurchEvent[],
  scale: number,
): boolean {
  const [leader] = group;
  if (!leader) return false;
  const margin = GROUP_PX / scale;
  const near = leader.start + margin;
  const reach = Math.max(
    near,
    ...group.map((member) => (member.end ?? 0) + margin),
  );
  return event.start <= reach;
}

const spanOf = (event: ChurchEvent): number =>
  (event.end ?? event.start) - event.start;

/** The event that shows for its group: the one spanning the most years. */
function widest(group: ChurchEvent[]): ChurchEvent {
  return group.reduce((best, event) =>
    spanOf(event) > spanOf(best) ? event : best,
  );
}

/**
 * Groups milestones, single-year or spanning, that start closer than
 * GROUP_PX at the current zoom.
 */
export function groupChurch(events: ChurchEvent[], scale: number): Grouped[] {
  const groups: ChurchEvent[][] = [];
  const sorted = [...events].sort((a, b) => a.start - b.start);
  for (const event of sorted) {
    const open = groups.at(-1);
    if (open && joins(event, open, scale)) open.push(event);
    else groups.push([event]);
  }
  return groups.flatMap((group) => {
    const lead = widest(group);
    return group.map((event) => ({ event, group, merged: event !== lead }));
  });
}
