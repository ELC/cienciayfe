import { useNavigate } from "@tanstack/react-router";
import type { MouseEvent, ReactElement, ReactNode } from "react";

import "./SectionHeading.scss";

type SectionHeadingProps = {
  fragment: string;
  className?: string;
  id?: string;
  children: ReactNode;
};

export function SectionHeading({
  fragment,
  children,
  ...heading
}: SectionHeadingProps): ReactElement {
  const navigate = useNavigate();
  const select = (event: MouseEvent<HTMLAnchorElement>): void => {
    event.preventDefault();
    void navigate({
      to: "./",
      hash: fragment,
      resetScroll: false,
      hashScrollIntoView: false,
    });
    document
      .getElementById(fragment)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const href = `#${fragment}`;
  return (
    <h2 {...heading}>
      <a className="section-heading" href={href} onClick={select}>
        {children}
      </a>
    </h2>
  );
}
