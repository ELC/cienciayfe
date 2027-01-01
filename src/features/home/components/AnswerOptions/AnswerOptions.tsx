import type { CSSProperties, ReactElement } from "react";

import {
  CHOICES_PER_ROUND,
  ChoiceOutcome,
  choiceOutcome,
  currentRound,
  type QuizState,
} from "../../quiz/index.js";
import { Confetti } from "../index.js";
import "./AnswerOptions.scss";

type AnswerOptionsProps = {
  quiz: QuizState;
  onAnswer: (slug: string) => void;
};

const placeholder = (index: number): ReactElement => (
  <button
    key={`placeholder-${index}`}
    type="button"
    className="answer-options__option answer-options__option--placeholder"
    disabled
    aria-hidden
  />
);

export function AnswerOptions({
  quiz,
  onAnswer,
}: AnswerOptionsProps): ReactElement {
  const choices = currentRound(quiz)?.choices ?? [];
  const options = Array.from({ length: CHOICES_PER_ROUND }, (_, index) => {
    const choice = choices[index];
    if (!choice) return placeholder(index);
    const outcome = choiceOutcome(quiz, choice.slug);
    const style = {
      "--index": index,
      "--offset-from-center": index - (CHOICES_PER_ROUND - 1) / 2,
    } as CSSProperties;
    const celebrate =
      outcome === ChoiceOutcome.Right && choice.slug === quiz.pickedSlug;
    return (
      <button
        key={index}
        type="button"
        className={`answer-options__option answer-options__option--${outcome}`}
        style={style}
        disabled={outcome !== ChoiceOutcome.Pending || quiz.cardLeaving}
        onClick={() => onAnswer(choice.slug)}
      >
        <span key={choice.slug} className="answer-options__name">
          {choice.personal.name}
        </span>
        {celebrate ? <Confetti /> : null}
      </button>
    );
  });

  const listClass = quiz.cardLeaving
    ? "answer-options answer-options--leaving"
    : "answer-options";
  return <div className={listClass}>{options}</div>;
}
