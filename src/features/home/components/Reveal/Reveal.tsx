import type { ReactElement, ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@i18n";
import type { ScientistSummary } from "@scientist";

import { useHomePage } from "../../hooks/index.js";
import { RevealPeople } from "../index.js";
import { useStepByStep } from "./hooks.js";
import "./Reveal.scss";

type RevealProps = { scientists: ScientistSummary[]; afterSkipping: boolean };

type CatalogLinkProps = { label: string };

function CatalogLink({ label }: CatalogLinkProps): ReactElement {
  const lang = useLanguage();
  const params = { lang };
  return (
    <Link to="/$lang/catalog/" params={params} className="reveal__cta">
      {label}
    </Link>
  );
}

/** `finale`: the last step, holding the people and the link on. */
type RevealStepProps = {
  shown: boolean;
  finale?: boolean;
  children: ReactNode;
};

/** A step that fades in once scrolled to, hidden from readers until then. */
function RevealStep({
  shown,
  finale = false,
  children,
}: RevealStepProps): ReactElement {
  const shownClass = shown ? " reveal__step--shown" : "";
  const finaleClass = finale ? " reveal__finale" : "";
  const className = `reveal__step${shownClass}${finaleClass}`;
  const hidden = !shown;
  return (
    <div className={className} aria-hidden={hidden}>
      {children}
    </div>
  );
}

export function Reveal({
  scientists,
  afterSkipping,
}: RevealProps): ReactElement {
  const { text } = useHomePage();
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
  const isShown = (index: number): boolean => index < shownCount;
  const steps = parts.map((part, index) => (
    <RevealStep key={index} shown={isShown(index)}>
      {part}
    </RevealStep>
  ));
  const revealClass = afterSkipping ? "reveal reveal--full-screen" : "reveal";

  return (
    <section ref={ref} className={revealClass}>
      {steps}
      <RevealStep shown={peopleShown} finale>
        <RevealPeople
          scientists={scientists}
          shown={peopleShown}
          withFacts={afterSkipping}
        />
        <CatalogLink label={text.reveal.cta} />
      </RevealStep>
    </section>
  );
}
