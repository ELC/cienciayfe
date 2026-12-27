export const START = 1450;
export const END = 2000;

/** Pixels per year at each zoom step. */
export const ZOOMS = [1, 2, 3, 5, 8, 14, 24];
export const DEFAULT_ZOOM = 2;
/** Lanes are packed at this zoom or the current one if smaller, so zooming
 * in never moves a life. */
export const PACK_SCALE = ZOOMS[1] ?? 2;

/** Room before START on the time axis, in px. */
export const PAD = 44;
/** Below this width the spine turns vertical. */
export const FLIP_WIDTH = 640;
export const AXIS_GAP = 12;
/** Share of the viewport height the horizontal chart takes. */
export const FIT_RATIO = 0.92;
/** Room between the outermost lanes and the chart's edge, in px. */
export const EDGE_PAD = 36;

export const PORTRAIT = 26;
/** Minimum gap between neighbouring circles, in px. */
export const CLEARANCE_PX = 5;
export const MIN_SPAN_PX = 18;
export const NAME_HEIGHT = 17;
export const NAME_FONT = "13.6px system-ui, sans-serif";
/** Room a name takes along a horizontal lane, in px. */
export const NAME_ROOM = 90;
