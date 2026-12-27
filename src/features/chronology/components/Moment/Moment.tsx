import type { ReactElement, ReactNode } from "react";

import "./Moment.scss";

export const MomentTone = { Field: "field", Accent: "accent" } as const;
export type MomentTone = (typeof MomentTone)[keyof typeof MomentTone];

export type MomentHeading = { kicker: string; title: string; place: string };

/** `added` fades the moment in, when it joins an open list. */
export type MomentLook = { tone: MomentTone; added: boolean };

type MomentProps = {
  heading: MomentHeading;
  look: MomentLook;
  children: ReactNode;
};

/** A card (kind, title, place) followed by its text. */
export function Moment({ heading, look, children }: MomentProps): ReactElement {
  const className = [
    "moment",
    `moment--${look.tone}`,
    look.added ? "moment--added" : "",
  ].join(" ");
  return (
    <article className={className}>
      <div className="moment__card">
        <p className="moment__kind">{heading.kicker}</p>
        <p className="moment__head">{heading.title}</p>
        <p className="moment__place">{heading.place}</p>
      </div>
      {children}
    </article>
  );
}
