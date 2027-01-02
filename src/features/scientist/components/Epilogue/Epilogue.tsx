import type { ReactElement } from "react";
import type { Epilogue } from "@scientist";

import { RichText, SectionHeading } from "../index.js";

import { useScientistPage } from "../../hooks/index.js";
import "./Epilogue.scss";

export const epilogueAnchor = "reflection";

type EpilogueProps = { epilogue: Epilogue };

export function Epilogue({ epilogue }: EpilogueProps): ReactElement {
  const { reflection, verse } = epilogue;
  const {
    text: { epilogueTitle },
  } = useScientistPage();
  const paragraphs = reflection.map((paragraph) => (
    <p key={paragraph} className="epilogue__paragraph">
      <RichText text={paragraph} />
    </p>
  ));
  const citation = `${verse.citation} (${verse.translation})`;
  const titleId = `${epilogueAnchor}-titulo`;
  return (
    <section
      className="epilogue"
      id={epilogueAnchor}
      aria-labelledby={titleId}
      data-fragment
    >
      <SectionHeading
        fragment={epilogueAnchor}
        className="epilogue__title"
        id={titleId}
      >
        {epilogueTitle}
      </SectionHeading>
      {paragraphs}
      <blockquote className="epilogue__verse">
        <p className="epilogue__verse-text">{verse.text}</p>
        <cite className="epilogue__citation">{citation}</cite>
      </blockquote>
    </section>
  );
}
