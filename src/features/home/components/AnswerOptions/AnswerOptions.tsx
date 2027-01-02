import type { ReactElement } from "react";

import {
  CHOICES_PER_ROUND,
  ChoiceOutcome,
  choiceOutcome,
  currentRound,
  type QuizState,
} from "../../quiz/index.js";
import { AnswerOption } from "../index.js";
import "./AnswerOptions.scss";

type AnswerOptionsProps = {
  quiz: QuizState;
  onAnswer: (slug: string) => void;
};

const placeholder = (index: number): ReactElement => {
  const key = `placeholder-${index}`;
  return (
    <button
      key={key}
      type="button"
      className="answer-options__option answer-options__option--placeholder"
      disabled
      aria-hidden
    />
  );
};

export function AnswerOptions({
  quiz,
  onAnswer,
}: AnswerOptionsProps): ReactElement {
  const choices = currentRound(quiz)?.choices ?? [];
  const options = Array.from({ length: CHOICES_PER_ROUND }, (_, index) => {
    const choice = choices[index];
    if (!choice) return placeholder(index);
    const outcome = choiceOutcome(quiz, choice.slug);
    const celebrate =
      outcome === ChoiceOutcome.Right && choice.slug === quiz.pickedSlug;
    const state = { index, outcome, locked: quiz.cardLeaving, celebrate };
    return (
      <AnswerOption
        key={index}
        choice={choice}
        state={state}
        onAnswer={onAnswer}
      />
    );
  });

  const listClass = quiz.cardLeaving
    ? "answer-options answer-options--leaving"
    : "answer-options";
  return <div className={listClass}>{options}</div>;
}
