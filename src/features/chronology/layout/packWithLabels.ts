import type { Person } from "../data/index.js";
import { type Area, hits, type LabelBox, overlaps } from "./areas.js";
import {
  BALANCE,
  best,
  closeness,
  lastYear,
  type NamePlace,
  type Placed,
} from "./lanes.js";

/** Small pull towards the axis, so ties keep lanes compact. */
const OUTWARD = 0.05;
const ROWS = [0, 1, 2];
/** Cost of a lane whose name fits no row; overlaps add to it. */
const NO_ROW = 100;

type Taken = { bars: Area[]; names: Area[]; placed: Placed[] };

type Fit = { box: LabelBox; taken: Taken; person: Person };

type Option = {
  lane: number;
  bar: Area;
  name: Area;
  label: NamePlace;
  cost: number;
};

function barArea(fit: Fit, lane: number): Area {
  const { box, person } = fit;
  const x = box.cross(lane);
  const { portrait, clearance } = box.years;
  return {
    x0: x - box.laneWidth / 2,
    x1: x + box.laneWidth / 2,
    t0: person.born - portrait - clearance,
    t1: lastYear(person) + portrait + clearance,
  };
}

function nameArea(fit: Fit, centre: number, row: number): Area {
  const { box, person } = fit;
  const half = box.nameHalf(person) + box.clearancePx;
  const top = person.born - box.years.portrait;
  return {
    x0: centre - half,
    x1: centre + half,
    t0: top - (row + 1) * box.years.name - box.years.clearance,
    t1: top - row * box.years.name,
  };
}

/** The name's centre: above the portrait at `x`, shifted inwards so it
 * stays within the chart. */
function nameCentre(fit: Fit, x: number): number {
  const { box, person } = fit;
  const half = box.nameHalf(person);
  return Math.min(box.bounds[1] - half, Math.max(box.bounds[0] + half, x));
}

/** A lane's bar and the first free row for its name, or null if taken. */
function optionAt(fit: Fit, lane: number): Option | null {
  const { box, taken } = fit;
  const bar = barArea(fit, lane);
  if (hits(bar, taken.bars) > 0) return null;
  const x = box.cross(lane);
  const centre = nameCentre(fit, x);
  const clear = (row: number): boolean => {
    const area = nameArea(fit, centre, row);
    return (
      hits(area, taken.names) === 0 &&
      !box.blocked.some((other) => overlaps(area, other))
    );
  };
  const row = ROWS.find(clear);
  const cost = row ?? NO_ROW + hits(nameArea(fit, centre, 0), taken.names);
  const label = { row: row ?? 0, shift: centre - x };
  return { lane, bar, name: nameArea(fit, centre, label.row), label, cost };
}

function scoreFor(fit: Fit): (option: Option) => number {
  const { box, taken, person } = fit;
  const signOf = (lane: number): number => Math.sign(box.cross(lane));
  const onSide = (sign: number): number =>
    taken.placed.filter((other) => signOf(other.lane) === sign).length;
  const neighbours = {
    placed: taken.placed,
    distance: (a: number, b: number): number =>
      Math.abs(box.cross(a) - box.cross(b)) / box.laneWidth,
  };
  return ({ lane }) =>
    closeness(person, lane, neighbours) -
    BALANCE * onSide(signOf(lane)) -
    (OUTWARD * Math.abs(box.cross(lane))) / box.laneWidth;
}

/** The first lane past the usable ones where the bar fits. */
function overflowOption(fit: Fit, lanes: number): Option {
  let lane = lanes;
  let option = optionAt(fit, lane);
  while (!option) {
    lane += 1;
    option = optionAt(fit, lane);
  }
  return option;
}

function choose(fit: Fit, lanes: number): Option {
  const options = Array.from({ length: lanes }, (_, lane) =>
    optionAt(fit, lane),
  ).filter((option) => option !== null);
  const lowest = Math.min(...options.map((option) => option.cost));
  const [first = overflowOption(fit, lanes), ...rest] = options.filter(
    (option) => option.cost === lowest,
  );
  return best(first, rest, scoreFor(fit));
}

function usableLanes(box: LabelBox): number {
  const side = box.laneWidth / 2;
  let lanes = 0;
  const fits = (lane: number): boolean =>
    box.cross(lane) - side >= box.bounds[0] &&
    box.cross(lane) + side <= box.bounds[1];
  while (fits(lanes)) lanes += 1;
  return lanes;
}

/**
 * Lane packing for horizontal names that sit right above the portrait
 * (shifted inwards at the chart edges). Bars only avoid bars and names only
 * avoid names and the axis labels; a name moves up a row when the one above
 * its portrait is taken. Names may cover other bars (drawn on a solid chip).
 */
export function packWithLabels(people: Person[], box: LabelBox): Placed[] {
  const taken: Taken = { bars: [], names: [], placed: [] };
  let lanes = usableLanes(box);
  for (const person of people) {
    const choice = choose({ box, taken, person }, lanes);
    lanes = Math.max(lanes, choice.lane + 1);
    taken.bars.push(choice.bar);
    taken.names.push(choice.name);
    taken.placed.push({ ...person, lane: choice.lane, label: choice.label });
  }
  return taken.placed;
}
