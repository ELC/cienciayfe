import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type RefObject,
} from "react";

type TapToFlip = {
  ref: RefObject<HTMLAnchorElement | null>;
  flipModifiers: string;
  onClick: (event: MouseEvent) => void;
};

/**
 * On screens without hover, the first tap flips the card to show its back
 * and the second opens it. Tapping anywhere else flips it face up again.
 * Only a real pointer flips it on hover: touch screens fake a sticky hover
 * on long presses and scroll gestures.
 */
export function useTapToFlip(): TapToFlip {
  const ref = useRef<HTMLAnchorElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [hasRealHover, setHasRealHover] = useState(false);

  useEffect(() => setHasRealHover(matchMedia("(hover: hover)").matches), []);

  useEffect(() => {
    if (!flipped) return;
    const unflip = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setFlipped(false);
    };
    document.addEventListener("pointerdown", unflip);
    return () => {
      document.removeEventListener("pointerdown", unflip);
    };
  }, [flipped]);

  const onClick = (event: MouseEvent) => {
    if (flipped || hasRealHover) return;
    event.preventDefault();
    setFlipped(true);
  };

  const flippedClass = flipped ? " scientist-card--flipped" : "";
  const hoverClass = hasRealHover ? " scientist-card--hoverable" : "";
  return { ref, flipModifiers: `${flippedClass}${hoverClass}`, onClick };
}
