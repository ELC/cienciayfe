import type { ReactElement } from "react";

import type { Reference, Scientist } from "@shared";

import {
  type LifeEvent,
  type Detail,
  epilogueOf,
  galleryOf,
  lifeOf,
  storyOf,
} from "../../data/index.js";
import {
  Epilogue,
  Note,
  Paper,
  ScrollTimeline,
  StoryMoments,
  TimelineCarousel,
} from "../index.js";

type PaperColumnsProps = { scientist: Scientist; detail: Detail };

function uniqueReferences(references: Reference[]): Reference[] {
  return [
    ...new Map(
      references.map((reference) => [reference.title, reference]),
    ).values(),
  ];
}

export function PaperColumns({
  scientist,
  detail,
}: PaperColumnsProps): ReactElement {
  const events = lifeOf(scientist.slug);
  const moments = storyOf(events);
  const epilogue = epilogueOf(scientist.slug);
  const { denomination } = epilogue;
  const references = uniqueReferences([
    denomination.reference,
    ...moments.map((moment) => moment.reference),
  ]);
  const noteOf = (reference: Reference): number =>
    references.findIndex((candidate) => candidate.title === reference.title) +
    1;
  const imagesOf = (event: LifeEvent): ReturnType<typeof galleryOf> =>
    galleryOf(scientist.slug, event);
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
  return <Paper scientist={scientist} detail={detail} slots={slots} />;
}
