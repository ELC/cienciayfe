import type { ReactElement } from "react";

import { aboutParagraphs } from "./data/index.js";

import "./AboutPage.scss";

export function AboutPage(): ReactElement {
  const paragraphs = aboutParagraphs.map((text) => (
    <p key={text} className="about-page__paragraph">
      {text}
    </p>
  ));

  return (
    <section className="page">
      <h1 className="page__title">Acerca de</h1>
      {paragraphs}
    </section>
  );
}
