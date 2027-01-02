import type { CSSProperties, ReactElement } from "react";

import { dotLook, MAX_DOTS, windowStart } from "./dots.js";

import "./CarouselDots.scss";

type CarouselDotsProps = { count: number; progress: number };

function dotStyle(index: number, count: number, progress: number) {
  const { grow, scale } = dotLook(index, count, progress);
  return { "--dot-grow": grow, scale } as CSSProperties;
}

/** One dot per slide, the current one grown into a pill; a window of at
 * most MAX_DOTS slides along as the swipe moves. */
export function CarouselDots({
  count,
  progress,
}: CarouselDotsProps): ReactElement {
  const windowStyle = {
    "--dots-shown": Math.min(count, MAX_DOTS),
    "--dots-start": windowStart(count, progress),
  } as CSSProperties;
  const dots = Array.from({ length: count }, (_, index) => {
    const style = dotStyle(index, count, progress);
    return <span key={index} className="carousel-dots__dot" style={style} />;
  });
  return (
    <div className="carousel-dots" style={windowStyle} aria-hidden="true">
      <div className="carousel-dots__row">{dots}</div>
    </div>
  );
}
