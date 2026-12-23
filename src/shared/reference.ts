import {
  type Reference,
  type ScholarCitation,
  type UnverifiedReference,
  type VerifiedReference,
  VerifiedReferenceSchema,
} from "./types.js";

export function scholarReference(
  title: string,
  { user, citation }: ScholarCitation,
): VerifiedReference {
  const params = new URLSearchParams({
    view_op: "view_citation",
    hl: "en",
    user,
    citation_for_view: `${user}:${citation}`,
  });
  return {
    title,
    url: `https://scholar.google.com/citations?${params.toString()}`,
  };
}

export function unverifiedReference(title: string): UnverifiedReference {
  return { title };
}

export function isVerifiedReference(reference: Reference): reference is VerifiedReference {
  return VerifiedReferenceSchema.safeParse(reference).success;
}
