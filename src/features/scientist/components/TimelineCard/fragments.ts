import { type LifeEvent, LifeEventKind } from "@scientist";

const kindFragments: Record<LifeEventKind, string> = {
  [LifeEventKind.Born]: "birth",
  [LifeEventKind.Studied]: "studies",
  [LifeEventKind.Family]: "family",
  [LifeEventKind.Work]: "work",
  [LifeEventKind.Faith]: "faith",
  [LifeEventKind.Discovery]: "discovery",
  [LifeEventKind.Published]: "published",
  [LifeEventKind.Controversy]: "controversy",
  [LifeEventKind.Died]: "death",
};

/** e.g. `1609-published`; repeats get `-2`, `-3`… */
export function eventFragments(events: LifeEvent[]): string[] {
  const seen = new Map<string, number>();
  return events.map((event) => {
    const base = `${event.year}-${kindFragments[event.kind]}`;
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    return count === 1 ? base : `${base}-${count}`;
  });
}
