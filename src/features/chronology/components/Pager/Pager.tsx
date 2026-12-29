import type { ReactElement, ReactNode } from "react";

import { useChronologyPage } from "../../hooks/index.js";
import { type Pages, useArrowPages } from "./hooks.js";

type PagerProps<T> = {
  pages: Pages<T>;
  /** Shown above the counter once the last page is reached. */
  closing?: ReactNode;
};

/** The panel's footer: where you are, and buttons (and arrow keys) to turn
 * the pages. Styled by the `life-detail` block it sits in. */
export function Pager<T>({
  pages,
  closing,
}: PagerProps<T>): ReactElement | null {
  const {
    text: { life },
  } = useChronologyPage();
  useArrowPages(pages);
  const shown = pages.last ? " life-detail__slot--shown" : "";
  if (pages.first && pages.last) {
    // One page: nothing to turn, only the closing link (if any) remains.
    return closing ? (
      <div className="life-detail__footer">
        <div className="life-detail__slot life-detail__slot--shown">
          {closing}
        </div>
      </div>
    ) : null;
  }
  return (
    <div className="life-detail__footer">
      <div className={`life-detail__slot${shown}`} inert={!pages.last}>
        {closing}
      </div>
      <p className="life-detail__progress">
        {pages.start + 1}–{pages.start + pages.items.length} / {pages.total}
      </p>
      <div className="life-detail__actions">
        <button
          type="button"
          className="life-detail__link life-detail__link--ghost"
          disabled={pages.first}
          onClick={pages.previous}
        >
          {life.previous}
        </button>
        <button
          type="button"
          className="life-detail__link"
          disabled={pages.last}
          onClick={pages.next}
        >
          {life.next}
        </button>
      </div>
    </div>
  );
}
