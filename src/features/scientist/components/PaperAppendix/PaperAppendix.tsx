import type { ReactElement } from "react";
import type { Reference } from "@reference";
import type { Detail } from "@scientist";

import { SectionHeading } from "../index.js";

import { type PaperSection, paperSections } from "./sections.js";

import { useScientistPage } from "../../hooks/index.js";
import "./PaperAppendix.scss";

const detailsAnchor = "details";

type PaperAppendixProps = { detail: Detail; storyReferences: Reference[] };

type AppendixSectionProps = { section: PaperSection };

function AppendixSection({ section }: AppendixSectionProps): ReactElement {
  return (
    <section id={section.id} className="paper-appendix__section" data-fragment>
      <SectionHeading
        className="paper-appendix__section-title"
        fragment={section.id}
      >
        {section.title}
      </SectionHeading>
      {section.content}
    </section>
  );
}

export function PaperAppendix({
  detail,
  storyReferences,
}: PaperAppendixProps): ReactElement {
  const {
    text: { appendix },
  } = useScientistPage();
  const sections = paperSections(detail, [...storyReferences], appendix);
  const items = sections.map((section) => (
    <AppendixSection key={section.id} section={section} />
  ));
  return (
    <div className="paper-appendix" id={detailsAnchor} data-fragment>
      <SectionHeading
        fragment={detailsAnchor}
        className="paper-appendix__title"
      >
        {appendix.title}
      </SectionHeading>
      {items}
    </div>
  );
}
