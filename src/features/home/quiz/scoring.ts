import { DECK_SIZE } from "./deck.js";

const MAX_POINTS = 1000;
const MIN_POINTS = 100;
const POINTS_LOST_PER_SECOND = 100;

export const Verdict = {
  Excellent: "excellent",
  Good: "good",
  Fair: "fair",
  Low: "low",
} as const;
export type Verdict = (typeof Verdict)[keyof typeof Verdict];

/** Rounded to tens, so the total reads as a score rather than a timing. */
export function pointsFor(answerMs: number): number {
  const lost = (Math.max(0, answerMs) / 1000) * POINTS_LOST_PER_SECOND;
  return Math.max(MIN_POINTS, Math.round((MAX_POINTS - lost) / 10) * 10);
}

export function verdictFor(points: number): Verdict {
  const shareOfBest = points / (DECK_SIZE * MAX_POINTS);
  if (shareOfBest > 0.8) return Verdict.Excellent;
  if (shareOfBest > 0.5) return Verdict.Good;
  if (shareOfBest > 0.2) return Verdict.Fair;
  return Verdict.Low;
}
