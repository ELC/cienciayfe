import type { ReactElement } from "react";
import type { Reference } from "@reference";

import { useScientistPage } from "../../hooks/index.js";

type CiteProps = { reference: Reference; number: number };

/** Styled by the `paper-appendix` block it sits in. */
export function Cite({ reference, number }: CiteProps): ReactElement {
  const { citeUrl } = useScientistPage();
  const href = citeUrl(reference);
  return (
    <sup className="paper-appendix__cite">
      <a
        className="paper-appendix__cite-link"
        href={href}
        target="_blank"
        rel="noreferrer"
      >
        {number}
      </a>
    </sup>
  );
}
