import type { ReactElement } from "react";

import { useAboutContent } from "./hooks/index.js";
import "./page.scss";

export function AboutPage(): ReactElement {
  const aboutText = useAboutContent();
  const paragraphs = aboutText.paragraphs.map((text) => (
    <p key={text} className="about-page__paragraph">
      {text}
    </p>
  ));

  return (
    <section className="page">
      <h1 className="page__title">{aboutText.title}</h1>
      {paragraphs}
    </section>
  );
}
