import type { ReactElement } from "react";

import { useHomePage } from "../../hooks/index.js";
import { DECK_SIZE, type Score, verdictFor } from "../../quiz/index.js";
import { CountUp } from "../index.js";
import "./ScoreBoard.scss";

type ScoreBoardProps = { score: Score; onRetry: () => void };

export function ScoreBoard({ score, onRetry }: ScoreBoardProps): ReactElement {
  const {
    text: { score: copy },
  } = useHomePage();
  const tally = `${score.hits} ${copy.outOf} ${DECK_SIZE} ${copy.correct}`;
  const verdict = copy.verdicts[verdictFor(score.points)];

  return (
    <div className="score-board">
      <h1 className="score-board__points">
        <CountUp to={score.points} />
        <small className="score-board__unit">{copy.points}</small>
      </h1>
      <p className="score-board__summary">
        {tally} · {verdict}
      </p>
      <button type="button" className="score-board__retry" onClick={onRetry}>
        {copy.retry}
      </button>
    </div>
  );
}
