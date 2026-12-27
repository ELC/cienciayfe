import type { Reference } from "../types.js";
import { citationUrl } from "./citation.js";

type CitationUrl = (reference: Reference) => string;

/** How components get the link for a Reference. */
export function useCitationUrl(): CitationUrl {
  return citationUrl;
}
