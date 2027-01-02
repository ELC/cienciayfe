import type { ReactElement } from "react";

import type { Reference } from "@reference";
import { type LifeEvent, LifeEventKind } from "@scientist";

import { Moment, MomentTone, Story } from "../index.js";
import { useChronologyPage } from "../../hooks/index.js";

type LifeMomentProps = { event: LifeEvent; references: Reference[] };

/** One moment of a life: its card and its story, with the source's number
 * among the life's `references`. */
export function LifeMoment({
  event,
  references,
}: LifeMomentProps): ReactElement {
  const {
    labels: { kinds },
  } = useChronologyPage();
  const number =
    references.findIndex((ref) => ref.title === event.reference.title) + 1;
  const heading = {
    kicker: `${event.year} · ${kinds[event.kind]}`,
    title: event.title,
    place: `📍 ${event.place}`,
  };
  const tone =
    event.kind === LifeEventKind.Faith ? MomentTone.Accent : MomentTone.Field;
  const look = { tone };
  const note = { reference: event.reference, number };
  return (
    <Moment heading={heading} look={look}>
      <Story text={event.story} note={note} />
    </Moment>
  );
}
