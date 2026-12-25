import { type LifeEvent, LifeEventKind } from "../../data/index.js";

const kindFragments: Record<LifeEventKind, string> = {
  [LifeEventKind.Born]: "nacimiento",
  [LifeEventKind.Studied]: "estudios",
  [LifeEventKind.Family]: "familia",
  [LifeEventKind.Work]: "trabajo",
  [LifeEventKind.Faith]: "fe",
  [LifeEventKind.Discovery]: "descubrimiento",
  [LifeEventKind.Published]: "publicacion",
  [LifeEventKind.Controversy]: "controversia",
  [LifeEventKind.Died]: "muerte",
};

/** e.g. `1609-publicacion`; repeats get `-2`, `-3`… */
export function eventFragments(events: LifeEvent[]): string[] {
  const seen = new Map<string, number>();
  return events.map((event) => {
    const base = `${event.year}-${kindFragments[event.kind]}`;
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    return count === 1 ? base : `${base}-${count}`;
  });
}
