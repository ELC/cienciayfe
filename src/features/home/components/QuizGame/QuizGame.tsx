import type { CSSProperties, ReactElement } from "react";

import { useHomePage, type Quiz } from "../../hooks/index.js";
import { DECK_SIZE, QuizStage } from "../../quiz/index.js";
import { AnswerOptions, CardDeck } from "../index.js";
import "./QuizGame.scss";

const DEAL_STAGGER_MS = 120;
const DEAL_MS = DECK_SIZE * DEAL_STAGGER_MS + 150;

export function QuizGame({ quiz, actions }: Quiz): ReactElement {
  const { text } = useHomePage();
  const dealing = quiz.stage === QuizStage.Intro;
  const dealTiming = {
    "--deal-stagger": `${DEAL_STAGGER_MS}ms`,
    "--deal-duration": `${dealing ? DEAL_MS : 0}ms`,
  } as CSSProperties;

  return (
    <div className="quiz-game" style={dealTiming}>
      <h1 className="quiz-game__heading">{text.quiz.heading}</h1>
      <CardDeck quiz={quiz} onStart={actions.start} onNext={actions.next} />
      <AnswerOptions quiz={quiz} onAnswer={actions.answer} />
      <button type="button" className="quiz-game__skip" onClick={actions.skip}>
        {text.quiz.skip} →
      </button>
    </div>
  );
}
