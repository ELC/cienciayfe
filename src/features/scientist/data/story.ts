import type { LifeEvent, StoryMoment } from "@scientist";

/** one moment per life event so both columns stay in sync. */
export function storyOf(events: LifeEvent[]): StoryMoment[] {
  return events.map((event) => ({
    kind: event.kind,
    story: event.story,
    reference: event.reference,
  }));
}
