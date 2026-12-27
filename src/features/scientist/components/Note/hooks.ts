import { type RefObject, useEffect, useId, useState } from "react";

import { Key } from "@shared";

const PIN_EVENT = "note:pin";

/**
 * Hovering pins the card until another note is hovered. Scrolling unpins
 * too: the moment fades out, the card would linger.
 */
export function usePinned(
  note: RefObject<HTMLElement | null>,
): [boolean, () => void] {
  const id = useId();
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const onPin = (event: Event): void => {
      if (event instanceof CustomEvent && event.detail !== id) {
        setPinned(false);
      }
    };
    addEventListener(PIN_EVENT, onPin);
    return () => removeEventListener(PIN_EVENT, onPin);
  }, [id]);
  useEffect(() => {
    if (!pinned) {
      return;
    }
    const unpin = (): void => setPinned(false);
    const onClick = (event: MouseEvent): void => {
      if (!note.current?.contains(event.target as Node)) unpin();
    };
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === Key.Escape) unpin();
    };
    addEventListener("click", onClick);
    addEventListener("keydown", onKey);
    addEventListener("scroll", unpin, { passive: true });
    return () => {
      removeEventListener("click", onClick);
      removeEventListener("keydown", onKey);
      removeEventListener("scroll", unpin);
    };
  }, [pinned, note]);
  const pin = (): void => {
    dispatchEvent(new CustomEvent(PIN_EVENT, { detail: id }));
    setPinned(true);
  };
  return [pinned, pin];
}
