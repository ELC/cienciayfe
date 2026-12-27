import type { Reference } from "../types.js";

/** `-`, `,` and `&` are text-fragment syntax, so encode them too. */
function encodeFragmentText(text: string): string {
  return encodeURIComponent(text).replaceAll("-", "%2D");
}

/** The link highlights the quoted passage on the page. */
export function citationUrl(reference: Reference): string {
  return `${reference.url}#:~:text=${encodeFragmentText(reference.quote)}`;
}
