import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@i18n";
import type { ScientistSummary } from "@scientist";

import { useHomePage } from "../../hooks/index.js";
import { RevealPeople } from "../index.js";
import { useStepByStep } from "./hooks.js";
import "./Reveal.scss";

type RevealProps = { scientists: ScientistSummary[]; afterSkipping: boolean };

export function Reveal({
  scientists,
  afterSkipping,
}: RevealProps): ReactElement {
  const { text } = useHomePage();
  const lang = useLanguage();
  const lines = afterSkipping
    ? text.reveal.afterSkipping
    : text.reveal.afterPlaying;
  const parts = [
    <p className="reveal__question">{lines.question}</p>,
    <h2 className="reveal__title">{lines.title}</h2>,
    <p className="reveal__lede">{lines.lede}</p>,
  ];
  const { ref, shownCount } = useStepByStep(parts.length + 1);
  const peopleShown = shownCount > parts.length;
  const steps = parts.map((part, index) => {
    const shown = index < shownCount;
    const stepClass = shown
      ? "reveal__step reveal__step--shown"
      : "reveal__step";
    return (
      <div key={index} className={stepClass} aria-hidden={!shown}>
        {part}
      </div>
    );
  });
  const finaleClass = peopleShown
    ? "reveal__step reveal__step--shown reveal__finale"
    : "reveal__step reveal__finale";
  const revealClass = afterSkipping ? "reveal reveal--full-screen" : "reveal";

  return (
    <section ref={ref} className={revealClass}>
      {steps}
      <div className={finaleClass} aria-hidden={!peopleShown}>
        <RevealPeople
          scientists={scientists}
          shown={peopleShown}
          withFacts={afterSkipping}
        />
        <Link to="/$lang/catalog/" params={{ lang }} className="reveal__cta">
          {text.reveal.cta}
        </Link>
      </div>
    </section>
  );
}
