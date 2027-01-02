import type { LifeEvent } from "@scientist";

import { CLEARANCE_PX, DOT_GAP_PX } from "./constants.js";

export type Cluster = { year: number; events: LifeEvent[] };

/** Diameter in px of a cluster's circle, by event count and position. */
export type SizeOf = (count: number, index: number) => number;

export type Clustering = { scale: number; sizeOf: SizeOf };

/** The first circle stays on its earliest year: it carries the portrait. */
function centre(cluster: Cluster, index: number): number {
  const [first] = cluster.events;
  if (index === 0 && first) return first.year;
  const sum = cluster.events.reduce((total, event) => total + event.year, 0);
  return sum / cluster.events.length;
}

/** Px between the centres of the circles at `index` and the one before it
 * for their edges to keep CLEARANCE_PX. */
function gapNeeded(clusters: Cluster[], index: number, sizeOf: SizeOf): number {
  const radius = (at: number): number =>
    sizeOf(clusters[at]?.events.length ?? 0, at) / 2;
  const touching = radius(index - 1) + radius(index) + CLEARANCE_PX;
  return Math.max(touching, DOT_GAP_PX);
}

/** Merges the last circle into the previous one while they overlap. */
function mergeTail(clusters: Cluster[], clustering: Clustering): void {
  const { scale, sizeOf } = clustering;
  for (let i = clusters.length - 1; i > 0; i -= 1) {
    const last = clusters[i];
    const previous = clusters[i - 1];
    if (!last || !previous) return;
    const needed = gapNeeded(clusters, i, sizeOf);
    if ((last.year - previous.year) * scale >= needed) return;
    previous.events.push(...last.events);
    clusters.pop();
    previous.year = centre(previous, i - 1);
  }
}

/**
 * Merges circles until every pair of neighbours keeps CLEARANCE_PX between
 * their edges at the current zoom.
 */
export function clusterEvents(
  events: LifeEvent[],
  clustering: Clustering,
): Cluster[] {
  const clusters: Cluster[] = [];
  const sorted = [...events].sort((a, b) => a.year - b.year);
  for (const event of sorted) {
    clusters.push({ year: event.year, events: [event] });
    mergeTail(clusters, clustering);
  }
  // Like the first, a group holding the life's last moment sits on it.
  const tail = clusters.at(-1);
  const last = tail?.events.at(-1);
  if (tail && last && clusters.length > 1) tail.year = last.year;
  return clusters;
}
