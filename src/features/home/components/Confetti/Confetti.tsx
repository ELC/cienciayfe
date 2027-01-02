import type { CSSProperties, ReactElement } from "react";

import "./Confetti.scss";

const COLORS = [
  "var(--color-accent)",
  "var(--field-astronomy)",
  "var(--field-physics)",
  "var(--field-chemistry)",
  "var(--field-biology)",
  "var(--color-text)",
];
const PIECES = 36;

function pieceStyle(index: number): CSSProperties {
  const angle = (index / PIECES) * Math.PI * 2 + (index % 3) * 0.3;
  const distanceRem = 8 + ((index * 37) % 9);
  return {
    "--to-x": `${Math.cos(angle) * distanceRem}rem`,
    "--to-y": `${Math.sin(angle) * distanceRem - 4}rem`,
    "--spin": `${(index * 97) % 720}deg`,
    "--delay": `${(index % 5) * 30}ms`,
    background: COLORS[index % COLORS.length],
  } as CSSProperties;
}

/** A one-shot burst: remount it to replay. */
export function Confetti(): ReactElement {
  const pieces = Array.from({ length: PIECES }, (_, index) => {
    const style = pieceStyle(index);
    return <span key={index} className="confetti__piece" style={style} />;
  });
  return (
    <div className="confetti" aria-hidden>
      {pieces}
    </div>
  );
}
