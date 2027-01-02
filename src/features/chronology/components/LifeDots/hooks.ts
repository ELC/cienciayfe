import type { Placed } from "../../layout/index.js";

import { useChronologyPage } from "../../hooks/index.js";

export function useDotLabel(person: Placed, size: number): string {
  const { text } = useChronologyPage();
  const word = size === 1 ? text.life.moment : text.life.moments;
  return `${person.name}: ${size} ${word}`;
}
