export type HiddenProps = { "aria-hidden"?: true; tabIndex?: -1 };

/** Spread on an element that is drawn but stands for nothing on its own,
 * like a mark merged into its group's first. */
export function hiddenIf(hidden: boolean): HiddenProps {
  return hidden ? { "aria-hidden": true, tabIndex: -1 } : {};
}
