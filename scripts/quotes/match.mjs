import { closestPassage } from "./align.mjs";
import { fragmentForm } from "./text.mjs";

/** Share of the out-of-context translation's word stems the passage needs. */
const MIN_SCORE = 0.6;

/**
 * Lower near the Quote's spot on the page, where little else can match, as
 * long as enough words match that a short Quote can't match by chance.
 */
const MIN_NEAR_SCORE = 0.5;
const MIN_NEAR_SHARED = 4;

/** Where the Quote sits on the original page, as a share of its length. */
export function positionOf(original, quote) {
  const page = fragmentForm(original);
  const at = page.indexOf(fragmentForm(quote));
  return at < 0 ? null : at / page.length;
}

/** Google left the page, or at least this passage, in the original. */
export function isUntranslated(page, quote) {
  return fragmentForm(page).includes(fragmentForm(quote));
}

/** The Quote's wording on the translated page, or `null` if not found. */
export function wordingOn(page, target, near) {
  if (near !== null) {
    const found = closestPassage(page, target, near);
    const close = found !== null && found.score >= MIN_NEAR_SCORE;
    if (close && found.shared >= MIN_NEAR_SHARED) return found.text;
  }
  const found = closestPassage(page, target);
  return found !== null && found.score >= MIN_SCORE ? found.text : null;
}
