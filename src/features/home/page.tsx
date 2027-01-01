import type { ReactElement } from "react";

import { QuizGame, Reveal, ScoreBoard } from "./components/index.js";
import { useQuiz } from "./hooks/index.js";
import { QuizStage } from "./quiz/index.js";
import "./page.scss";

const FACT_CARDS_AFTER_SKIPPING = 4;

function HomeContent(): ReactElement {
  const { quiz, actions } = useQuiz();
  const scientists = quiz.deck.map((round) => round.answer);

  if (quiz.stage === QuizStage.Skipped) {
    const featured = scientists.slice(0, FACT_CARDS_AFTER_SKIPPING);
    return <Reveal scientists={featured} afterSkipping />;
  }
  if (quiz.stage === QuizStage.Finished) {
    return (
      <>
        <ScoreBoard score={quiz.score} onRetry={actions.retry} />
        <Reveal scientists={scientists} afterSkipping={false} />
      </>
    );
  }
  return <QuizGame quiz={quiz} actions={actions} />;
}

export function HomePage(): ReactElement {
  return (
    <div className="home-page">
      <HomeContent />
    </div>
  );
}
