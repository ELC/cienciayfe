import type { CSSProperties, ReactElement } from "react";
import type { ScientistSummary } from "@scientist";

import { CHOICES_PER_ROUND, ChoiceOutcome } from "../../quiz/index.js";
import { Confetti } from "../index.js";

type OptionState = {
  index: number;
  outcome: ChoiceOutcome;
  /** The quiz can't take an answer: already answered or moving on. */
  locked: boolean;
  /** The reader picked this right answer: burst confetti. */
  celebrate: boolean;
};

type AnswerOptionProps = {
  choice: ScientistSummary;
  state: OptionState;
  onAnswer: (slug: string) => void;
};

/** Styled by the `answer-options` block. */
export function AnswerOption({
  choice,
  state,
  onAnswer,
}: AnswerOptionProps): ReactElement {
  const { index, outcome } = state;
  const className = `answer-options__option answer-options__option--${outcome}`;
  const style = {
    "--index": index,
    "--offset-from-center": index - (CHOICES_PER_ROUND - 1) / 2,
  } as CSSProperties;
  const disabled = outcome !== ChoiceOutcome.Pending || state.locked;
  const handleClick = (): void => onAnswer(choice.slug);
  const { celebrate } = state;
  return (
    <button
      type="button"
      className={className}
      style={style}
      disabled={disabled}
      onClick={handleClick}
    >
      <span key={choice.slug} className="answer-options__name">
        {choice.personal.name}
      </span>
      {celebrate && <Confetti />}
    </button>
  );
}
