import {
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Key } from "@shared";

/** Calls `close` on Escape or on a pointer down outside `container`. */
export function useDismiss(
  container: RefObject<HTMLElement | null>,
  open: boolean,
  close: () => void,
): void {
  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointer = (event: PointerEvent): void => {
      if (!container.current?.contains(event.target as Node)) {
        close();
      }
    };
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === Key.Escape) {
        close();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [container, open, close]);
}

type PickerMenu = {
  container: RefObject<HTMLDivElement | null>;
  open: boolean;
  toggle: () => void;
  close: () => void;
};

export function usePickerMenu(): PickerMenu {
  const container = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(container, open, close);
  const toggle = (): void => setOpen(!open);
  return { container, open, toggle, close };
}
