import type { ReactElement, ReactNode } from "react";
import type { Reference } from "@reference";

import type { Claim, Detail } from "@scientist";

import type { ScientistContent } from "@content";
import { Cite, Controversy, ReferenceItem } from "../index.js";

type AppendixContent = ScientistContent["appendix"];

type Disputed = Detail["controversies"][number];

type ClaimListProps = {
  claims: Claim[];
  numberOf: (reference: Reference) => number;
};

export type PaperSection = { id: string; title: string; content: ReactNode };

type ClaimItemProps = { claim: Claim; number: number };

function ClaimItem({ claim, number }: ClaimItemProps): ReactElement {
  return (
    <li className="paper-appendix__claim">
      {claim.text}
      <Cite reference={claim.reference} number={number} />
    </li>
  );
}

function ClaimList({ claims, numberOf }: ClaimListProps): ReactElement {
  const items = claims.map((claim) => (
    <ClaimItem
      key={claim.text}
      claim={claim}
      number={numberOf(claim.reference)}
    />
  ));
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
  const numbersOf = (controversy: Disputed): number[] =>
    controversy.references.map(numberOf);
  return detail.controversies.map((controversy) => (
    <Controversy
      key={controversy.title}
      controversy={controversy}
      numbers={numbersOf(controversy)}
    />
  ));
}

type BibliographyEntryProps = { reference: Reference; index: number };

/** `#ref-N` is where the story's and the appendix's citations point. */
function BibliographyEntry({
  reference,
  index,
}: BibliographyEntryProps): ReactElement {
  const id = `ref-${index + 1}`;
  return (
    <li className="paper-appendix__reference" id={id}>
      <ReferenceItem reference={reference} />
    </li>
  );
}

function bibliographyItems(references: Reference[]): ReactElement[] {
  return references.map((reference, index) => (
    <BibliographyEntry
      key={reference.title}
      reference={reference}
      index={index}
    />
  ));
}

export function paperSections(
  detail: Detail,
  references: Reference[],
  appendix: AppendixContent,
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
            id: "controversies",
            title: appendix.controversies,
            content: controversies,
          },
        ]
      : [];
  return [
    { id: "biography", title: appendix.biography, content: biography },
    {
      id: "scientific-contributions",
      title: appendix.contributions,
      content: contributions,
    },
    { id: "faith", title: appendix.faith, content: faith },
    ...controversySections,
    {
      id: "references",
      title: appendix.references,
      content: <ol className="paper-appendix__bibliography">{bibliography}</ol>,
    },
  ];
}
