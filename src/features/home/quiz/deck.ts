import type { ScientistSummary } from "@scientist";

export const DECK_SIZE = 5;
export const CHOICES_PER_ROUND = 3;

export type Round = {
  answer: ScientistSummary;
  choices: ScientistSummary[];
};

function shuffled<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

function roundFor(
  answer: ScientistSummary,
  scientists: readonly ScientistSummary[],
): Round {
  const others = scientists.filter((s) => s.slug !== answer.slug);
  const decoys = shuffled(others).slice(0, CHOICES_PER_ROUND - 1);
  return { answer, choices: shuffled([answer, ...decoys]) };
}

/** A different scientist per round, each among random decoys. */
export function drawDeck(scientists: readonly ScientistSummary[]): Round[] {
  return shuffled(scientists)
    .slice(0, DECK_SIZE)
    .map((answer) => roundFor(answer, scientists));
}
