import type { ReactElement } from "react";

import { useAboutPage } from "./hooks/index.js";
import "./page.scss";

export function AboutPage(): ReactElement {
  const { text: aboutText } = useAboutPage();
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
