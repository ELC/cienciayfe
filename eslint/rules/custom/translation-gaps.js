const keysOf = (value) => Object.keys(value ?? {});

/** Keys in one list and not the other, as `missing`/`extra` gaps. */
function compareKeys(what, expected, actual) {
  const want = new Set(expected);
  const have = new Set(actual);
  const missing = [...want].filter((key) => !have.has(key));
  const extra = [...have].filter((key) => !want.has(key));
  return [
    ...missing.map((key) => `missing ${what} "${key}"`),
    ...extra.map((key) => `extra ${what} "${key}"`),
  ];
}

function compareLengths(what, expected, actual) {
  const counts = [expected, actual].map((list) => list?.length ?? 0);
  if (counts[0] === counts[1]) return [];
  return [`${what}: ${counts[1]} texts for ${counts[0]} facts`];
}

function scientistGaps(facts, text) {
  const { contributions, faith, controversies } = facts.detail;
  const galleryKeys = keysOf(facts.gallery);
  const lifeIds = facts.life.map(({ id }) => id);
  return [
    ...compareKeys("life event", lifeIds, keysOf(text.life)),
    ...compareKeys("gallery key", galleryKeys, keysOf(text.gallery)),
    ...galleryKeys.flatMap((key) =>
      compareLengths(
        `gallery "${key}"`,
        facts.gallery[key],
        text.gallery?.[key],
      ),
    ),
    ...compareLengths(
      "contributions",
      contributions,
      text.detail?.contributions,
    ),
    ...compareLengths("faith claims", faith, text.detail?.faith),
    ...compareLengths(
      "controversies",
      controversies,
      text.detail?.controversies,
    ),
  ];
}

/** Text the Language lacks for a fact, or has for no fact. */
export function textGaps(facts, text) {
  if (!Array.isArray(facts)) return scientistGaps(facts, text);
  const ids = facts.map(({ id }) => id);
  return compareKeys("church event", ids, keysOf(text.events));
}

/** A cited Quote needs its wording in each Language but its page's own. */
function citedGap(quote, listed, language) {
  const entries = Object.values(listed).map((quotes) => quotes.get(quote));
  const froms = new Set(entries.filter(Boolean).map((entry) => entry.from));
  if (froms.size > 1)
    return [`quote listed with different \`from\`s: "${quote}"`];
  if (listed[language].has(quote) || froms.has(language)) return [];
  if (froms.size === 0) {
    return [`no wording in any language but its page's for "${quote}"`];
  }
  return [`no wording for "${quote}"`];
}

function listedGap(entry, language, cited) {
  if (!cited.has(entry.quote))
    return [`lists an uncited quote: "${entry.quote}"`];
  if (entry.from === language)
    return [`lists a ${language} quote: "${entry.quote}"`];
  return [];
}

/**
 * `quotes` gaps in `language`: every Quote cited from a translatable page
 * needs its wording, and every entry must be such a Quote.
 * @param folder The facts' References, each Language's `quotes` list, and
 *   the Quotes `pending` a human review, which may lack a wording.
 */
export function quoteGaps(folder, language, isTranslatable) {
  const { references, quotes, pending } = folder;
  const listed = Object.fromEntries(
    Object.entries(quotes).map(([name, list]) => [
      name,
      new Map(list.map((entry) => [entry.quote, entry])),
    ]),
  );
  const cited = new Set(
    references
      .filter((reference) => isTranslatable(reference.url))
      .map((reference) => reference.quote),
  );
  return [
    ...[...cited]
      .filter((quote) => !pending.has(quote))
      .flatMap((quote) => citedGap(quote, listed, language)),
    ...quotes[language].flatMap((entry) => listedGap(entry, language, cited)),
  ];
}
