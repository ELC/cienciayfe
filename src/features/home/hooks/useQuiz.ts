import { useEffect, useRef, useState } from "react";

import {
  drawDeck,
  newQuiz,
  type QuizState,
  skipQuiz,
  startPlaying,
  toNextCard,
  withAnswer,
  withCardLeaving,
} from "../quiz/index.js";
import { useHomePage } from "./useHomePage.js";

const CARD_LEAVE_MS = 450;
const CARD_SETTLE_MS = 600;

export type QuizActions = {
  start: () => void;
  answer: (slug: string) => void;
  next: () => void;
  skip: () => void;
  retry: () => void;
};

export type Quiz = { quiz: QuizState; actions: QuizActions };

/**
 * The deck is drawn after mounting, so the server and the browser first
 * render the same (empty) deck.
 */
export function useQuiz(): Quiz {
  const { all } = useHomePage();
  const [quiz, setQuiz] = useState(() => newQuiz([]));
  const cardShownAt = useRef(0);

  useEffect(() => setQuiz(newQuiz(drawDeck(all))), [all]);
  useEffect(() => {
    cardShownAt.current = performance.now() + CARD_SETTLE_MS;
  }, [quiz.card, quiz.stage]);

  const afterCardLeaves = (update: (quiz: QuizState) => QuizState) => {
    setQuiz(withCardLeaving);
    setTimeout(() => setQuiz(update), CARD_LEAVE_MS);
  };
  const answerMs = () => performance.now() - cardShownAt.current;

  const actions: QuizActions = {
    start: () => afterCardLeaves(startPlaying),
    answer: (slug) => setQuiz((q) => withAnswer(q, slug, answerMs())),
    next: () => afterCardLeaves(toNextCard),
    skip: () => setQuiz(skipQuiz),
    retry: () => setQuiz(newQuiz(drawDeck(all))),
  };
  return { quiz, actions };
}
