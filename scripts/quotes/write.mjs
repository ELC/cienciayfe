import { readFile, writeFile } from "node:fs/promises";

/** Under the 120-character limit on string literals, with room to indent. */
const MAX_CHUNK = 100;

/** A string literal, split at spaces into `+`-joined shorter ones. */
function literal(text) {
  const chunks = [];
  let rest = text;
  while (rest.length > MAX_CHUNK) {
    const cut = rest.lastIndexOf(" ", MAX_CHUNK);
    const end = cut > 0 ? cut + 1 : MAX_CHUNK;
    chunks.push(rest.slice(0, end));
    rest = rest.slice(end);
  }
  chunks.push(rest);
  return chunks.map((chunk) => JSON.stringify(chunk)).join(" +\n");
}

function entry({ quote, from, wording }) {
  const fields = [
    `quote: ${literal(quote)},`,
    `from: ${JSON.stringify(from)},`,
    `wording: ${literal(wording)},`,
  ];
  return `{\n${fields.join("\n")}\n},`;
}

/** The text object's last property, `quotes`, ends right before `};`. */
const block = /^ {2}quotes: \[(\]|[\s\S]*?^ {2}\]),?\n(?=\};)/m;

/** Rewrites the `quotes` list of a text file; Prettier indents it after. */
export async function writeQuotes(file, quotes) {
  const source = await readFile(file, "utf8");
  if (!block.test(source)) {
    throw new Error(`${file} doesn't end with a \`quotes\` list`);
  }
  const list = quotes.length === 0 ? "" : `\n${quotes.map(entry).join("\n")}\n`;
  await writeFile(file, source.replace(block, `quotes: [${list}],\n`));
}
