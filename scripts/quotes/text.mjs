/** Inline elements don't split words; Google wraps translations in `font`. */
const inline =
  "a|abbr|b|bdi|cite|em|font|i|mark|q|s|small|span|strong|sub|sup|u";
const entities = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decode(text) {
  return text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code) => {
    if (code.startsWith("#")) {
      const hex = code[1] === "x" || code[1] === "X";
      return String.fromCodePoint(
        parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10),
      );
    }
    return entities[code.toLowerCase()] ?? match;
  });
}

/** The page's visible text, roughly as the browser matches text fragments. */
export function pageText(html) {
  const text = html
    .replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(new RegExp(`</?(?:${inline})\\b[^>]*>`, "gi"), "")
    .replace(/<[^>]+>/g, " ");
  return decode(text).replace(/\s+/g, " ").normalize("NFC");
}

/** Case and whitespace don't matter to text fragments; punctuation does. */
export function fragmentForm(text) {
  return text.normalize("NFC").replace(/\s+/g, " ").trim().toLowerCase();
}
