import type { Person } from "../data/index.js";

export type NamePlace = { row: number; shift: number };

export type LanePlace = { lane: number; label: NamePlace };

export type Placed = Person & LanePlace;

/** How lane distance is measured when scoring links. */
export type LaneDistance = (a: number, b: number) => number;

export type Neighbours = { placed: Placed[]; distance: LaneDistance };

/** How much one more life on a side of the axis outweighs a link. */
export const BALANCE = 0.5;

/** Last year drawn for a person, posthumous events included. */
export const lastYear = (person: Person): number =>
  Math.max(person.died, ...person.events.map((event) => event.year));

const yearsApart = (a: Person, b: Person): number =>
  Math.max(0, a.born - b.died, b.born - a.died);

/** Pull towards linked people, weighting near contemporaries more. */
export function closeness(
  person: Person,
  lane: number,
  neighbours: Neighbours,
): number {
  return neighbours.placed
    .filter((other) => person.links.includes(other.slug))
    .reduce((total, other) => {
      const time = 1 / (1 + yearsApart(person, other) / 20);
      const space = 1 / (1 + neighbours.distance(lane, other.lane));
      return total + time * space;
    }, 0);
}

/** The highest scoring item; ties keep the earliest. */
export const best = <T>(first: T, rest: T[], score: (item: T) => number): T =>
  rest.reduce((top, item) => (score(item) > score(top) ? item : top), first);

/** Even lanes sit below (or right of) the axis, odd ones above. */
export const sideOf = (lane: number): number => (lane % 2 === 0 ? 1 : -1);

/** Position of a lane counted outwards from the axis, signed by side. */
export const spineSlot = (lane: number): number =>
  sideOf(lane) * (Math.floor(lane / 2) + (lane % 2));

export const laneCount = (placed: Placed[]): number =>
  Math.max(...placed.map((person) => person.lane)) + 1;

/** Start of each lane across the axis, alternating sides, `gap` px off it. */
export function spineCross(
  axis: number,
  laneSize: number,
  gap: number,
): (lane: number) => number {
  return (lane) => {
    const k = Math.floor(lane / 2);
    return lane % 2 === 0
      ? axis + gap + k * laneSize
      : axis - gap - (k + 1) * laneSize;
  };
}
