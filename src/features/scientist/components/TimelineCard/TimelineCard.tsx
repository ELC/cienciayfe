import type { ReactElement } from "react";
import {
  type HistoricalImage,
  type LifeEvent,
  LifeEventKind,
} from "@scientist";

import { useScientistPage } from "../../hooks/index.js";
import { Gallery } from "../index.js";

import "./TimelineCard.scss";

type TimelineCardProps = {
  event: LifeEvent;
  images: HistoricalImage[];
  sheet?: boolean;
};

function cardClass(event: LifeEvent, hasImages: boolean): string {
  const faith =
    event.kind === LifeEventKind.Faith ? " timeline-card--faith" : "";
  const gallery = hasImages ? " timeline-card--gallery" : "";
  return `timeline-card${faith}${gallery}`;
}

/** With pictures, the whole card is the button that opens them. */
export function TimelineCard({
  event,
  images,
  sheet,
}: TimelineCardProps): ReactElement {
  const {
    labels: { kinds },
  } = useScientistPage();
  const className = cardClass(event, images.length > 0);
  const kind = kinds[event.kind];
  const content = (
    <>
      <p className="timeline-card__kind">{kind}</p>
      <p className="timeline-card__title">{event.title}</p>
      <p className="timeline-card__place">📍 {event.place}</p>
    </>
  );
  if (images.length === 0) {
    return <div className={className}>{content}</div>;
  }
  return (
    <Gallery
      images={images}
      label={event.title}
      triggerClassName={className}
      sheet={sheet}
    >
      {content}
    </Gallery>
  );
}
