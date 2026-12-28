import type { CSSProperties } from "react";

import type { LifeEvent } from "@scientist";

import {
  boxStyle,
  circleSize,
  type Cluster,
  clusterEvents,
  lifeCentre,
  type Placed,
  timeAt,
  type Track,
} from "../../layout/index.js";

/**
 * Every moment gets its own circle, drawn at its cluster's position; only
 * the first of each cluster shows (`merged` hides the rest), so zooming in
 * slides them apart instead of popping them in.
 */
export type Dot = {
  key: string;
  event: LifeEvent;
  cluster: Cluster;
  merged: boolean;
  style: CSSProperties;
};

type Circle = { cluster: Cluster; size: number };

function dotStyle(
  track: Track,
  circle: Circle,
  event: LifeEvent,
): CSSProperties {
  const { scale, horizontal } = track.frame;
  const time = timeAt(scale, event.year);
  const offset = timeAt(scale, circle.cluster.year) - time;
  const box = { time, cross: lifeCentre(track), length: 0, size: 0 };
  return {
    ...boxStyle(box, horizontal),
    width: circle.size,
    height: circle.size,
    translate: horizontal
      ? `calc(${offset}px - 50%) -50%`
      : `-50% calc(${offset}px - 50%)`,
  };
}

export function dotsOf(person: Placed, track: Track): Dot[] {
  const sizeOf = circleSize(track);
  const clusters = clusterEvents(person.events, {
    scale: track.frame.scale,
    sizeOf,
  });
  return clusters.flatMap((cluster, index) => {
    const circle = { cluster, size: sizeOf(cluster.events.length, index) };
    return cluster.events.map((event, member) => ({
      key: `${event.year}-${event.title}`,
      event,
      cluster,
      merged: member > 0,
      style: dotStyle(track, circle, event),
    }));
  });
}
