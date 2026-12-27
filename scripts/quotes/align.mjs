const word = /[\p{L}\p{N}]+/gu;

/** Long enough to tell words apart, short enough to share inflections. */
const STEM_LENGTH = 5;

/** How far, as a share of the page, the passage may sit from `near`. */
const NEAR_SPAN = 0.15;

function stem(text) {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .slice(0, STEM_LENGTH);
}

function tokens(text) {
  return [...text.matchAll(word)].map((match) => ({
    word: stem(match[0]),
    start: match.index,
    end: match.index + match[0].length,
  }));
}

function counts(words) {
  const result = new Map();
  for (const item of words) {
    result.set(item, (result.get(item) ?? 0) + 1);
  }
  return result;
}

function overlap(wanted, window) {
  const left = new Map(wanted);
  let shared = 0;
  for (const token of window) {
    const remaining = left.get(token.word) ?? 0;
    if (remaining > 0) {
      left.set(token.word, remaining - 1);
      shared += 1;
    }
  }
  return shared;
}

/** The token range to search: all of it, or around the share `near`. */
function rangeOf(page, near) {
  if (near === null) return [0, page.length];
  const from = Math.floor((near - NEAR_SPAN) * page.length);
  const to = Math.ceil((near + NEAR_SPAN) * page.length);
  return [Math.max(0, from), Math.min(page.length, to)];
}

/** Windows a little shorter or longer than the target, word-aligned. */
function bestWindow(page, wanted, near) {
  const size = [...wanted.values()].reduce((sum, count) => sum + count, 0);
  const [from, to] = rangeOf(page, near);
  let best = null;
  for (let length = Math.max(1, size - 3); length <= size + 4; length++) {
    for (let start = from; start + length <= to; start++) {
      const first = page[start];
      const last = page[start + length - 1];
      if (!wanted.has(first.word) || !wanted.has(last.word)) {
        continue;
      }
      const window = page.slice(start, start + length);
      const shared = overlap(wanted, window);
      const score = shared / Math.max(size, length);
      if (best === null || score > best.score) {
        best = { score, shared, start: first.start, end: last.end };
      }
    }
  }
  return best;
}

/**
 * The run of words on the page closest to `target` (a translation of the
 * same passage done out of context), scored by the share of its word stems
 * it has (`shared` counts them). `near`, the passage's position on the
 * original page as a share of its length, narrows the search to the same
 * part of the translated page.
 */
export function closestPassage(text, target, near = null) {
  const wanted = tokens(target).map((token) => token.word);
  if (wanted.length === 0) {
    return null;
  }
  const best = bestWindow(tokens(text), counts(wanted), near);
  if (best === null) return null;
  const { score, shared } = best;
  return { score, shared, text: text.slice(best.start, best.end) };
}
