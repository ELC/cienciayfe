import type { ReactElement } from "react";

import "./MomentDots.scss";

type MomentDotsProps = { count: number; slide: number };

/** One dot per slide; the row keeps its height when there is only one. */
export function MomentDots({ count, slide }: MomentDotsProps): ReactElement {
  const dots = count > 1 ? Array.from({ length: count }, (_, i) => i) : [];
  return (
    <div className="moment-dots" aria-hidden="true">
      {dots.map((index) => {
        const active = index === slide ? "moment-dots__dot--active" : "";
        return <span key={index} className={`moment-dots__dot ${active}`} />;
      })}
    </div>
  );
}
