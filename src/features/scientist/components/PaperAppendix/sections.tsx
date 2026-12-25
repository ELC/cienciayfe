import type { ReactElement, ReactNode } from "react";

import type { Reference } from "@shared";

import type { Claim, Detail } from "../../data/index.js";
import { citationUrl, scientistContent } from "../../data/index.js";
import { ReferenceItem } from "../index.js";

const { appendix } = scientistContent;

type ClaimListProps = {
  claims: Claim[];
  numberOf: (reference: Reference) => number;
};

export type PaperSection = { id: string; title: string; content: ReactNode };

function cite(reference: Reference, number: number): ReactElement {
  return (
    <sup key={number} className="paper-appendix__cite">
      <a
        className="paper-appendix__cite-link"
        href={citationUrl(reference)}
        target="_blank"
        rel="noreferrer"
      >
        {number}
      </a>
    </sup>
  );
}

function ClaimList({ claims, numberOf }: ClaimListProps): ReactElement {
  const items = claims.map((claim) => {
    const number = numberOf(claim.reference);
    return (
      <li key={claim.text} className="paper-appendix__claim">
        {claim.text}
        {cite(claim.reference, number)}
      </li>
    );
  });
  return <ul className="paper-appendix__claims">{items}</ul>;
}

/** First-cited order; new references are appended to `references`. */
function citationNumbering(
  references: Reference[],
): (reference: Reference) => number {
  return (reference) => {
    const found = references.findIndex(
      (existing) => existing.title === reference.title,
    );
    if (found !== -1) {
      return found + 1;
    }
    references.push(reference);
    return references.length;
  };
}

function controversyBlocks(
  detail: Detail,
  numberOf: (reference: Reference) => number,
): ReactElement[] {
  return detail.controversies.map((controversy) => {
    const cites = controversy.references.map((reference) => {
      const number = numberOf(reference);
      return cite(reference, number);
    });
    return (
      <div key={controversy.title} className="paper-appendix__controversy">
        <h3 className="paper-appendix__controversy-title">
          {controversy.title}
        </h3>
        <p className="paper-appendix__paragraph">
          {controversy.summary}
          {cites}
        </p>
      </div>
    );
  });
}

function bibliographyItems(references: Reference[]): ReactElement[] {
  return references.map((reference, index) => (
    <li
      key={reference.title}
      className="paper-appendix__reference"
      id={`ref-${index + 1}`}
    >
      <ReferenceItem reference={reference} />
    </li>
  ));
}

export function paperSections(
  detail: Detail,
  references: Reference[],
): PaperSection[] {
  const numberOf = citationNumbering(references);
  const contributions = ClaimList({ claims: detail.contributions, numberOf });
  const faith = ClaimList({ claims: detail.faith, numberOf });
  const controversies = controversyBlocks(detail, numberOf);
  const bibliography = bibliographyItems(references);
  const biography = detail.biography.map((paragraph) => (
    <p key={paragraph} className="paper-appendix__paragraph">
      {paragraph}
    </p>
  ));
  const controversySections =
    controversies.length > 0
      ? [
          {
            id: "controversias",
            title: appendix.controversies,
            content: controversies,
          },
        ]
      : [];
  return [
    { id: "biografia", title: appendix.biography, content: biography },
    {
      id: "contribuciones-cientificas",
      title: appendix.contributions,
      content: contributions,
    },
    { id: "fe", title: appendix.faith, content: faith },
    ...controversySections,
    {
      id: "referencias",
      title: appendix.references,
      content: <ol className="paper-appendix__bibliography">{bibliography}</ol>,
    },
  ];
}
