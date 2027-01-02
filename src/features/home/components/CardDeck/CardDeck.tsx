import type { CSSProperties, ReactElement } from "react";

import { useHomePage } from "../../hooks/index.js";
import {
  cardsBelow,
  isAnswered,
  QuizStage,
  type QuizState,
} from "../../quiz/index.js";
import { TopCard } from "../index.js";
import "./CardDeck.scss";

const TILT_PER_CARD_DEG = 1.5;

type CardDeckProps = {
  quiz: QuizState;
  onStart: () => void;
  onNext: () => void;
};

/** `depth`: how deep the card sits under the top one; `uncovered`: the top
 * card is leaving, so this one straightens and shows its riddle. */
type DeckCardProps = { riddle: string; depth: number; uncovered: boolean };

function DeckCard({ riddle, depth, uncovered }: DeckCardProps): ReactElement {
  const tilt = uncovered ? 0 : (depth + 1) * TILT_PER_CARD_DEG;
  const style = { rotate: `${tilt}deg`, "--depth": depth } as CSSProperties;
  const riddleClass = uncovered
    ? "card-deck__riddle"
    : "card-deck__riddle card-deck__riddle--hidden";
  return (
    <div className="card-deck__card" style={style}>
      <p className={riddleClass}>{riddle}</p>
    </div>
  );
}

export function CardDeck({
  quiz,
  onStart,
  onNext,
}: CardDeckProps): ReactElement {
  const { text } = useHomePage();
  const below = cardsBelow(quiz);
  const nextCardDepth = below.length - 1;
  const topCardKey = quiz.stage === QuizStage.Intro ? "intro" : quiz.card;
  const isNext = (depth: number): boolean =>
    depth === nextCardDepth && quiz.cardLeaving;
  const stack = below.map((round, depth) => (
    <DeckCard
      key={round.answer.slug}
      riddle={round.answer.personal.riddle}
      depth={depth}
      uncovered={isNext(depth)}
    />
  ));

  const nextDisabled = !isAnswered(quiz) || quiz.cardLeaving;

  return (
    <div className="card-deck">
      <div className="card-deck__stack">
        {stack}
        <TopCard key={topCardKey} quiz={quiz} onStart={onStart} />
      </div>
      <button
        type="button"
        className="card-deck__next"
        disabled={nextDisabled}
        onClick={onNext}
        aria-label={text.quiz.next}
      >
        →
      </button>
    </div>
  );
}
