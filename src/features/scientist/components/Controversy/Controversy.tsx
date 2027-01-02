import type { ReactElement } from "react";
import type { Detail } from "@scientist";

import { Cite } from "../index.js";

type ControversyProps = {
  controversy: Detail["controversies"][number];
  /** Each reference's citation number, numbered before rendering so the
   * bibliography lists them in first-cited order. */
  numbers: number[];
};

/** Styled by the `paper-appendix` block it sits in. */
export function Controversy({
  controversy,
  numbers,
}: ControversyProps): ReactElement {
  const cites = controversy.references.map((reference, index) => (
    <Cite key={numbers[index]} reference={reference} number={numbers[index]} />
  ));
  return (
    <div className="paper-appendix__controversy">
      <h3 className="paper-appendix__controversy-title">{controversy.title}</h3>
      <p className="paper-appendix__paragraph">
        {controversy.summary}
        {cites}
      </p>
    </div>
  );
}
