import type { ReactElement } from "react";

import "./MomentDots.scss";

type MomentDotsProps = { count: number; slide: number };

/** One dot per slide; the row keeps its height when there is only one. */
export function MomentDots({ count, slide }: MomentDotsProps): ReactElement {
  const indexes = count > 1 ? Array.from({ length: count }, (_, i) => i) : [];
  const dotClass = (index: number): string =>
    index === slide
      ? "moment-dots__dot moment-dots__dot--active"
      : "moment-dots__dot";
  const dots = indexes.map((index) => (
    <span key={index} className={dotClass(index)} />
  ));
  return (
    <div className="moment-dots" aria-hidden="true">
      {dots}
    </div>
  );
}
