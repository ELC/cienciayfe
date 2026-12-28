import type { ReactElement } from "react";

import type { Reference } from "@reference";

import "./ReferenceItem.scss";

type ReferenceItemProps = { reference: Reference };

export function ReferenceItem({ reference }: ReferenceItemProps): ReactElement {
  return (
    <a
      className="reference-item"
      href={reference.url}
      target="_blank"
      rel="noreferrer"
    >
      {reference.title}
    </a>
  );
}
