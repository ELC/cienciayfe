import type { ReactElement } from "react";
import type { Reference } from "@reference";
import {
  type LifeEvent,
  galleryOf,
  type Scientist,
  type StoryMoment,
} from "@scientist";

import { storyOf } from "../../data/index.js";
import {
  Epilogue,
  Note,
  Paper,
  ScrollTimeline,
  StoryMoments,
  TimelineCarousel,
} from "../index.js";

type PaperColumnsProps = { scientist: Scientist };

function uniqueReferences(references: Reference[]): Reference[] {
  return [
    ...new Map(
      references.map((reference) => [reference.title, reference]),
    ).values(),
  ];
}

/** The story's sources, numbered in first-cited order, and a reference's
 * number among them. */
type StoryNotes = {
  references: Reference[];
  noteOf: (reference: Reference) => number;
};

/** `lead` is cited first, in the byline, then each moment's source. */
function storyNotes(lead: Reference, moments: StoryMoment[]): StoryNotes {
  const references = uniqueReferences([
    lead,
    ...moments.map((moment) => moment.reference),
  ]);
  const noteOf = (reference: Reference): number =>
    references.findIndex((candidate) => candidate.title === reference.title) +
    1;
  return { references, noteOf };
}

export function PaperColumns({ scientist }: PaperColumnsProps): ReactElement {
  const { life: events, epilogue } = scientist;
  const moments = storyOf(events);
  const { denomination } = epilogue;
  const { references, noteOf } = storyNotes(denomination.reference, moments);
  const imagesOf = (event: LifeEvent): ReturnType<typeof galleryOf> =>
    galleryOf(scientist, event);
  const momentNote = (moment: StoryMoment): number => noteOf(moment.reference);
  const bylineNote = noteOf(denomination.reference);
  const byline = (
    <>
      {denomination.label}
      <Note reference={denomination.reference} number={bylineNote} />
    </>
  );
  const slots = {
    timelineColumn: <ScrollTimeline events={events} imagesOf={imagesOf} />,
    storyColumn: <StoryMoments moments={moments} noteOf={momentNote} />,
    carousel: (
      <TimelineCarousel
        events={events}
        moments={moments}
        imagesOf={imagesOf}
        noteOf={momentNote}
      />
    ),
    storyReferences: references,
    bylineSuffix: byline,
    epilogue: <Epilogue epilogue={epilogue} />,
  };
  return (
    <Paper scientist={scientist} detail={scientist.detail} slots={slots} />
  );
}
