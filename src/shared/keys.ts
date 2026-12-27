/** `KeyboardEvent.key` values the site handles. */
export const Key = {
  Escape: "Escape",
  ArrowUp: "ArrowUp",
  ArrowDown: "ArrowDown",
  ArrowLeft: "ArrowLeft",
  ArrowRight: "ArrowRight",
} as const;

export type Key = (typeof Key)[keyof typeof Key];
