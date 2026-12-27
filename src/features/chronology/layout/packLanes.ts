import type { Person } from "../data/index.js";
import {
  BALANCE,
  best,
  closeness,
  lastYear,
  type Placed,
  sideOf,
  spineSlot,
} from "./lanes.js";

type Packing = { laneEnds: number[]; placed: Placed[]; total: number };

const onSide = (placed: Placed[], side: number): number =>
  placed.filter((person) => sideOf(person.lane) === side).length;

/** A fresh lane on the side with fewer lanes (then fewer lives). */
function newLane(packing: Packing): number {
  const weight = (side: number): number =>
    packing.laneEnds.filter((_, lane) => sideOf(lane) === side).length *
      packing.total +
    onSide(packing.placed, side);
  let lane = weight(-1) < weight(1) ? 1 : 0;
  while (packing.laneEnds[lane] !== undefined) lane += 2;
  return lane;
}

function laneFor(packing: Packing, person: Person, gapYears: number): number {
  const free = packing.laneEnds.flatMap((end, lane) =>
    end + gapYears <= person.born ? [lane] : [],
  );
  const [first = newLane(packing), ...rest] = free;
  const neighbours = {
    placed: packing.placed,
    distance: (a: number, b: number): number =>
      Math.abs(spineSlot(a) - spineSlot(b)),
  };
  const score = (lane: number): number =>
    closeness(person, lane, neighbours) -
    BALANCE * onSide(packing.placed, sideOf(lane));
  return best(first, rest, score);
}

/**
 * Greedy interval packing on both sides of the axis; `gapYears` leaves room
 * for labels. Among the free lanes, picks the one closest on screen to the
 * people this one is linked to.
 */
export function packLanes(people: Person[], gapYears: number): Placed[] {
  const packing: Packing = { laneEnds: [], placed: [], total: people.length };
  for (const person of people) {
    const lane = laneFor(packing, person, gapYears);
    packing.laneEnds[lane] = lastYear(person);
    packing.placed.push({ ...person, lane, label: { row: 0, shift: 0 } });
  }
  return packing.placed;
}
