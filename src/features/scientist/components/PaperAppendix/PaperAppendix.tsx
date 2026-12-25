import type { ReactElement } from "react";

import type { Reference } from "@shared";

import type { Detail } from "../../data/index.js";
import { scientistContent } from "../../data/index.js";
import { SectionHeading } from "../index.js";

import { paperSections } from "./sections.js";

import "./PaperAppendix.scss";

const { appendix } = scientistContent;

const detailsAnchor = "detalles";

type PaperAppendixProps = { detail: Detail; storyReferences: Reference[] };

export function PaperAppendix({
  detail,
  storyReferences,
}: PaperAppendixProps): ReactElement {
  const sections = paperSections(detail, [...storyReferences]);
  const items = sections.map((section) => (
    <section
      key={section.id}
      id={section.id}
      className="paper-appendix__section"
      data-fragment
    >
      <SectionHeading
        className="paper-appendix__section-title"
        fragment={section.id}
      >
        {section.title}
      </SectionHeading>
      {section.content}
    </section>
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
