export const START = 1450;
export const END = 2000;

/** Pixels per year at each zoom step. */
export const ZOOMS = [1, 2, 3, 5, 8, 14];
export const DEFAULT_ZOOM = 2;
/** Lanes are packed at this zoom or the current one if smaller, so zooming
 * in never moves a life. */
export const PACK_SCALE = ZOOMS[1] ?? 2;

/** Room before START on the time axis, in px. */
export const PAD = 44;
/** Room after END on the time axis, in px. */
export const TAIL = 20;
/** From this width the panel docks beside the chart instead of a sheet. */
export const FLIP_WIDTH = 640;
export const AXIS_GAP = 12;
/** Share of the viewport height the chart takes at least. */
export const FIT_RATIO = 0.92;

export const PORTRAIT = 26;
/** Minimum gap between neighbouring circles, in px. */
export const CLEARANCE_PX = 5;
export const MIN_SPAN_PX = 18;
/** Least distance between two circles of a life, centre to centre, in px.
 * The chart is a schematic, like a metro map: a clean read beats exact
 * placement, so close moments merge early. */
export const DOT_GAP_PX = 32;
/** Church milestones closer than this, in px, share one mark. */
export const GROUP_PX = 44;
/** Room kept between a church mark's ends and the chart's edges, in px, so
 * the diamonds and group counts don't touch the panel beside it. */
export const MARK_INSET = 24;
export const NAME_HEIGHT = 17;
export const NAME_FONT = "13.6px system-ui, sans-serif";

/** How much a life's portrait and name grow on hover (see Life.scss). */
export const HOVER_SCALE = 2.4;
