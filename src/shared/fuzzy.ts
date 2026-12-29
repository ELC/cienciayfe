import Fuse from "fuse.js";

/** Shorter queries only match exactly: one typo in three letters is noise. */
const MIN_FUZZY_LENGTH = 4;

const fold = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/**
 * Finds the items whose texts contain the query, ignoring case and accents,
 * or, from four letters on, nearly contain it (minor misspellings). An empty
 * query matches every item.
 */
export function fuzzyMatcher<T>(
  items: readonly T[],
  textsOf: (item: T) => readonly string[],
): (query: string) => ReadonlySet<T> {
  const entries = items.map((item) => ({ item, texts: textsOf(item) }));
  const fuse = new Fuse(entries, {
    keys: ["texts"],
    threshold: 0.35,
    ignoreLocation: true,
    ignoreDiacritics: true,
  });
  return (query) => {
    const folded = fold(query.trim());
    if (folded === "") {
      return new Set(items);
    }
    const exact = entries.filter(({ texts }) =>
      texts.some((text) => fold(text).includes(folded)),
    );
    const fuzzy =
      folded.length < MIN_FUZZY_LENGTH
        ? []
        : fuse.search(folded).map((result) => result.item);
    return new Set([...exact, ...fuzzy].map(({ item }) => item));
  };
}
