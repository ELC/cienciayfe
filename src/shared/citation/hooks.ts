import { useLanguage } from "../i18n/index.js";
import type { Reference } from "../types.js";
import { citationUrl } from "./citation.js";

type CitationUrl = (reference: Reference) => string;

/** `citationUrl` in the current page's Language. */
export function useCitationUrl(): CitationUrl {
  const language = useLanguage();
  return (reference) => citationUrl(reference, language);
}
