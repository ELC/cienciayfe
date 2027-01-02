import type { ReactElement, ReactNode } from "react";

import { MomentDots } from "../index.js";
import { useMomentsTrack } from "./hooks.js";

import "./Moments.scss";

/** What the moments show: the items, which one opens first, how each is
 * drawn (a card) and its key. */
export type MomentSource<T> = {
  items: T[];
  focus: number;
  render: (item: T) => ReactNode;
  keyOf: (item: T) => string;
};

type MomentsProps<T> = {
  list: MomentSource<T>;
  carousel: boolean;
  onClose: () => void;
};

/**
 * The moments as a vertical list, or a swipeable carousel, opened at the
 * clicked one. The carousel reserves the height of the tallest moment (a
 * hidden copy of all of them), so swiping doesn't resize the sheet.
 */
export function Moments<T>(props: MomentsProps<T>): ReactElement {
  const { list, carousel, onClose } = props;
  const { track, slide, handlers } = useMomentsTrack({
    focus: list.focus,
    carousel,
    onClose,
  });
  const mode = carousel ? "carousel" : "list";
  const items = list.items.map((item) => (
    <li key={list.keyOf(item)} className="moments__item">
      {list.render(item)}
    </li>
  ));
  const className = `moments moments--${mode}`;
  return (
    <>
      <div className={className}>
        <ul ref={track} className="moments__list" {...handlers}>
          {items}
        </ul>
        {carousel && (
          <ul className="moments__sizer" aria-hidden="true">
            {items}
          </ul>
        )}
      </div>
      {carousel && <MomentDots count={list.items.length} slide={slide} />}
    </>
  );
}
