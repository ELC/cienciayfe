import { type MouseEvent, type RefObject, useRef } from "react";

export type Dialog = {
  ref: RefObject<HTMLDialogElement | null>;
  open: () => void;
  close: () => void;
  closeOnBackdrop: (event: MouseEvent<HTMLDialogElement>) => void;
};

export function useDialog(): Dialog {
  const ref = useRef<HTMLDialogElement>(null);
  const open = (): void => ref.current?.showModal();
  const close = (): void => ref.current?.close();
  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>): void => {
    if (event.target === ref.current) close();
  };
  return { ref, open, close, closeOnBackdrop };
}
