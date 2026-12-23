import type { ReactElement } from "react";

import { aboutContent } from "./data/index.js";

import "./page.scss";

export function AboutPage(): ReactElement {
  const paragraphs = aboutContent.paragraphs.map((text) => (
    <p key={text} className="about-page__paragraph">
      {text}
    </p>
  ));

  return (
    <section className="page">
      <h1 className="page__title">{aboutContent.title}</h1>
      {paragraphs}
    </section>
  );
}
