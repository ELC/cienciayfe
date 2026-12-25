import type { MouseEvent } from "react";

import { animateScroll } from "./animateScroll.js";

const JUMP_MS = 1200;

/** Centers the element, or aligns its top when taller than the screen. */
function slowScrollTo(target: HTMLElement): void {
  const rect = target.getBoundingClientRect();
  const offset =
    rect.height < innerHeight ? rect.height / 2 - innerHeight / 2 : 0;
  animateScroll(scrollY + rect.top + offset, JUMP_MS);
}

export function smoothJump(event: MouseEvent<HTMLAnchorElement>): void {
  event.preventDefault();
  const id = decodeURIComponent(event.currentTarget.hash.slice(1));
  const target = document.getElementById(id);
  if (target !== null) {
    slowScrollTo(target);
  }
}
