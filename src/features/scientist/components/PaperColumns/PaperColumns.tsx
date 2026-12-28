import type { ReactElement } from "react";
import type { Reference } from "@reference";
import { type LifeEvent, galleryOf, type Scientist } from "@scientist";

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

export function PaperColumns({ scientist }: PaperColumnsProps): ReactElement {
  const events = scientist.life;
  const moments = storyOf(events);
  const epilogue = scientist.epilogue;
  const { denomination } = epilogue;
  const references = uniqueReferences([
    denomination.reference,
    ...moments.map((moment) => moment.reference),
  ]);
  const noteOf = (reference: Reference): number =>
    references.findIndex((candidate) => candidate.title === reference.title) +
    1;
  const imagesOf = (event: LifeEvent): ReturnType<typeof galleryOf> =>
    galleryOf(scientist, event);
  const byline = (
    <>
      {denomination.label}
      <Note
        reference={denomination.reference}
        number={noteOf(denomination.reference)}
      />
    </>
  );
  const slots = {
    timelineColumn: <ScrollTimeline events={events} imagesOf={imagesOf} />,
    storyColumn: (
      <StoryMoments
        moments={moments}
        noteOf={(moment) => noteOf(moment.reference)}
      />
    ),
    carousel: (
      <TimelineCarousel
        events={events}
        moments={moments}
        imagesOf={imagesOf}
        noteOf={(moment) => noteOf(moment.reference)}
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
