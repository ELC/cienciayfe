import type { ReactElement } from "react";

import { useHomePage } from "../../hooks/index.js";
import {
  currentRound,
  isAnswered,
  QuizStage,
  type QuizState,
} from "../../quiz/index.js";
import "./TopCard.scss";

type TopCardProps = { quiz: QuizState; onStart: () => void };

function topCardClass(quiz: QuizState): string {
  const answeredWrong =
    isAnswered(quiz) && quiz.pickedSlug !== currentRound(quiz)?.answer.slug;
  const modifiers = [
    quiz.stage === QuizStage.Intro && "intro",
    answeredWrong && "wrong",
    quiz.cardLeaving && "leaving",
  ].filter(Boolean);
  return ["top-card", ...modifiers.map((m) => `top-card--${m}`)].join(" ");
}

function TopCardContent({ quiz, onStart }: TopCardProps): ReactElement {
  const { text } = useHomePage();
  const round = currentRound(quiz);
  if (round) {
    return <p className="top-card__riddle">{round.answer.personal.riddle}</p>;
  }
  return (
    <>
      <p className="top-card__riddle">{text.quiz.prompt}</p>
      <button
        type="button"
        className="top-card__start"
        disabled={quiz.cardLeaving}
        onClick={onStart}
      >
        {text.quiz.start}
      </button>
    </>
  );
}

export function TopCard({ quiz, onStart }: TopCardProps): ReactElement {
  const className = topCardClass(quiz);
  return (
    <article className={className}>
      <TopCardContent quiz={quiz} onStart={onStart} />
    </article>
  );
}
