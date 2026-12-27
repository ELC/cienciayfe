import type { Person } from "../data/index.js";

/** px across lanes (`x`) and years along them (`t`). */
export type Area = { x0: number; x1: number; t0: number; t1: number };

/** A name's height, the portrait's radius and the clearance, in years. */
export type LabelYears = { name: number; portrait: number; clearance: number };

/** Space reserved by horizontal names, in px across lanes and years along. */
export type LabelBox = {
  /** Centre of a lane, in px from the central axis. */
  cross: (lane: number) => number;
  laneWidth: number;
  /** Half a name's width, in px. */
  nameHalf: (person: Person) => number;
  years: LabelYears;
  clearancePx: number;
  /** Chart edges, in px from the axis. */
  bounds: [number, number];
  /** Areas names must avoid (e.g. year labels on the axis). */
  blocked: Area[];
};

export const overlaps = (a: Area, b: Area): boolean =>
  a.x0 < b.x1 && b.x0 < a.x1 && a.t0 < b.t1 && b.t0 < a.t1;

export const hits = (area: Area, list: Area[]): number =>
  list.filter((other) => overlaps(area, other)).length;
