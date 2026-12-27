import type { Person } from "../data/index.js";
import type { LabelBox } from "./areas.js";
import {
  AXIS_GAP,
  CLEARANCE_PX,
  EDGE_PAD,
  NAME_HEIGHT,
  NAME_ROOM,
  PORTRAIT,
} from "./constants.js";
import { clamp, nameWidth, tickYears } from "./geometry.js";
import { laneCount, type Placed, spineCross } from "./lanes.js";
import { packLanes } from "./packLanes.js";
import { packWithLabels } from "./packWithLabels.js";

/** Lives placed on lanes either side of a central axis. */
export type Spine = {
  placed: Placed[];
  laneSize: number;
  /** Start of a lane across the axis, in px. */
  laneCross: (lane: number) => number;
  crossLength: number;
  axisCross: number;
};

type Packed = { placed: Placed[]; laneSize: number };

/** Half the width a year label takes on the axis, in px. */
const TICK_HALF = 18;
const MAX_PASSES = 6;

/** Lanes stretch to fill `fitHeight`, names sit along them. */
export function horizontalSpine(
  people: Person[],
  packScale: number,
  fitHeight: number,
): Spine {
  const room = Math.max(NAME_ROOM, PORTRAIT + CLEARANCE_PX);
  const placed = packLanes(people, Math.ceil(room / packScale) + 1);
  const perSide = Math.ceil(laneCount(placed) / 2);
  const inset = AXIS_GAP + 4 + EDGE_PAD;
  const laneSize = clamp((fitHeight / 2 - inset) / perSide, 36, 140);
  const half = perSide * laneSize + inset;
  return {
    placed,
    laneSize,
    laneCross: spineCross(half, laneSize, AXIS_GAP),
    crossLength: 2 * half,
    axisCross: half,
  };
}

function labelBox(size: number, half: number, packScale: number): LabelBox {
  const portrait = clamp(size - 3, 10, PORTRAIT);
  const centre = spineCross(0, size, AXIS_GAP);
  return {
    cross: (lane) => centre(lane) + size / 2,
    laneWidth: size,
    nameHalf: (person) => nameWidth(person.short) / 2,
    years: {
      name: NAME_HEIGHT / packScale,
      portrait: portrait / 2 / packScale,
      clearance: CLEARANCE_PX / packScale,
    },
    clearancePx: 3,
    bounds: [-half, half],
    blocked: tickYears(packScale).map((year) => ({
      x0: -TICK_HALF,
      x1: TICK_HALF,
      t0: year - 8 / packScale,
      t1: year + 8 / packScale,
    })),
  };
}

/** Lanes shrink until every life fits the width, names drawn across them. */
function packVertical(
  people: Person[],
  width: number,
  packScale: number,
): Packed {
  const half = width / 2;
  const sizeFor = (placed: Placed[]): number =>
    clamp((half - AXIS_GAP) / Math.ceil(laneCount(placed) / 2), 12, 48);
  let size = 48;
  let placed = packWithLabels(people, labelBox(size, half, packScale));
  for (let pass = 0; pass < MAX_PASSES && sizeFor(placed) < size; pass += 1) {
    size = sizeFor(placed);
    placed = packWithLabels(people, labelBox(size, half, packScale));
  }
  return { placed, laneSize: Math.min(size, sizeFor(placed)) };
}

export function verticalSpine(
  people: Person[],
  packScale: number,
  width: number,
): Spine {
  const packed = packVertical(people, width, packScale);
  const half = width / 2;
  return {
    ...packed,
    laneCross: spineCross(half, packed.laneSize, AXIS_GAP),
    crossLength: width,
    axisCross: half,
  };
}
