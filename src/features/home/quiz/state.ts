import type { Round } from "./deck.js";
import { pointsFor } from "./scoring.js";

export const QuizStage = {
  Intro: "INTRO",
  Playing: "PLAYING",
  Finished: "FINISHED",
  Skipped: "SKIPPED",
} as const;
export type QuizStage = (typeof QuizStage)[keyof typeof QuizStage];

export const ChoiceOutcome = {
  Pending: "pending",
  Right: "right",
  Wrong: "wrong",
  Faded: "faded",
} as const;
export type ChoiceOutcome = (typeof ChoiceOutcome)[keyof typeof ChoiceOutcome];

export type Score = { points: number; hits: number };

export type QuizState = {
  deck: Round[];
  stage: QuizStage;
  card: number;
  pickedSlug: string | null;
  cardLeaving: boolean;
  score: Score;
};

export function newQuiz(deck: Round[]): QuizState {
  return {
    deck,
    stage: QuizStage.Intro,
    card: 0,
    pickedSlug: null,
    cardLeaving: false,
    score: { points: 0, hits: 0 },
  };
}

export function currentRound(quiz: QuizState): Round | null {
  return quiz.stage === QuizStage.Playing
    ? (quiz.deck[quiz.card] ?? null)
    : null;
}

/** The cards under the top one, from the bottom of the stack up. */
export function cardsBelow(quiz: QuizState): Round[] {
  const firstBelow = quiz.stage === QuizStage.Intro ? 0 : quiz.card + 1;
  return quiz.deck.slice(firstBelow).reverse();
}

export function isAnswered(quiz: QuizState): boolean {
  return quiz.pickedSlug !== null;
}

export function choiceOutcome(quiz: QuizState, slug: string): ChoiceOutcome {
  if (!isAnswered(quiz)) return ChoiceOutcome.Pending;
  if (slug === currentRound(quiz)?.answer.slug) return ChoiceOutcome.Right;
  return slug === quiz.pickedSlug ? ChoiceOutcome.Wrong : ChoiceOutcome.Faded;
}

export const withCardLeaving = (quiz: QuizState): QuizState => ({
  ...quiz,
  cardLeaving: true,
});

export const startPlaying = (quiz: QuizState): QuizState => ({
  ...quiz,
  stage: QuizStage.Playing,
  cardLeaving: false,
});

export const skipQuiz = (quiz: QuizState): QuizState => ({
  ...quiz,
  stage: QuizStage.Skipped,
});

export function withAnswer(
  quiz: QuizState,
  slug: string,
  answerMs: number,
): QuizState {
  const right = slug === currentRound(quiz)?.answer.slug;
  const { points, hits } = quiz.score;
  const score = right
    ? { points: points + pointsFor(answerMs), hits: hits + 1 }
    : quiz.score;
  return { ...quiz, pickedSlug: slug, score };
}

export function toNextCard(quiz: QuizState): QuizState {
  const card = quiz.card + 1;
  const stage = card < quiz.deck.length ? quiz.stage : QuizStage.Finished;
  return { ...quiz, card, stage, pickedSlug: null, cardLeaving: false };
}
