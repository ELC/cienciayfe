// Stores each Quote's source language and its wording on the translated page
// in the `quotes` list of the text files that cite it.
import { execFile } from "node:child_process";
import path from "node:path";
import process from "node:process";

import { openCache } from "./cache.mjs";
import { forget, renderedText } from "./chrome.mjs";
import { translate } from "./google.mjs";
import { foldersOf, loadApp, mapLimit, referencesOf } from "./load.mjs";
import { isUntranslated, positionOf, wordingOn } from "./match.mjs";
import { writeQuotes } from "./write.mjs";

const app = await loadApp();
const { shared, i18n } = app;
const references = referencesOf(shared, i18n.defaultLanguage);
const log = (line) => process.stdout.write(`${line}\n`);
log(`${references.length} references`);

/** Detects the source and translates into every other site language. */
async function machineTranslations(quote) {
  const first = await translate(quote, i18n.languages[0]);
  const texts = { [i18n.languages[0]]: first.text };
  for (const language of i18n.languages.slice(1)) {
    texts[language] = (await translate(quote, language, first.source)).text;
  }
  return { source: first.source.toLowerCase(), texts };
}

const machineCache = await openCache("machine");
const machine = await mapLimit(references, 2, async ({ quote }) => {
  const cached = machineCache.get(quote);
  if (cached !== undefined) return cached;
  const result = await machineTranslations(quote);
  await machineCache.set(quote, result);
  return result;
});

const jobs = references.flatMap((reference, index) =>
  i18n.languages
    .filter((language) => language !== machine[index].source)
    .filter(() => shared.isTranslatable(reference.url))
    .map((language) => ({ reference, index, language })),
);
const pages = new Map();
for (const job of jobs) {
  const { url } = job.reference;
  const source = machine[job.index].source;
  job.page = shared.translatedPageUrl(url, source, job.language);
  pages.set(job.page, null);
}
log(`${pages.size} translated pages to render`);
let rendered = 0;
await mapLimit([...pages.keys()], 1, async (page) => {
  pages.set(page, await renderedText(page, log));
  rendered += 1;
  if (rendered % 20 === 0) log(`rendered ${rendered}/${pages.size}`);
});

const keyOf = (reference) => `${reference.url}\n${reference.quote}`;
const sources = new Map(
  references.map((reference, index) => [
    keyOf(reference),
    machine[index].source,
  ]),
);
const wordings = new Map();
const misses = [];
const originals = new Map();
for (const job of jobs) {
  const { quote, url } = job.reference;
  if (!originals.has(url)) originals.set(url, await renderedText(url, log));
  const near = positionOf(originals.get(url), quote);
  const target = machine[job.index].texts[job.language];
  const page = pages.get(job.page);
  const wording = wordingOn(page, target, near);
  if (wording !== null) {
    wordings.set(`${job.language}\n${keyOf(job.reference)}`, wording);
  } else if (isUntranslated(page, quote)) {
    await forget(job.page);
    misses.push(`${job.language} ${url} (left untranslated; will rerender)`);
  } else {
    misses.push(`${job.language} ${url}\n  ${quote}`);
  }
}

/**
 * The folder's Quotes from pages in another language than `language`. Where
 * the page doesn't show the wording, the one in the file, if any, stays.
 */
function quotesIn(folder, language) {
  const listed = new Map(
    folder.quotes[language].map((quote) => [quote.quote, quote.wording]),
  );
  const quotes = new Map();
  for (const reference of folder.references) {
    const from = sources.get(keyOf(reference));
    if (from === language || !shared.isTranslatable(reference.url)) continue;
    const wording =
      wordings.get(`${language}\n${keyOf(reference)}`) ??
      listed.get(reference.quote);
    if (wording === undefined) continue;
    quotes.set(reference.quote, { quote: reference.quote, from, wording });
  }
  return [...quotes.values()];
}

const files = [];
for (const folder of foldersOf(shared, i18n.languages)) {
  for (const language of i18n.languages) {
    const file = path.join(app.root, folder.folder, `${language}.ts`);
    await writeQuotes(file, quotesIn(folder, language));
    files.push(file);
  }
}
await new Promise((resolve) => {
  execFile(
    "npx",
    ["prettier", "--write", ...files],
    { cwd: app.root },
    resolve,
  );
});
log(`${jobs.length - misses.length}/${jobs.length} translations found`);
log(misses.length ? `Not found on the page:\n${misses.join("\n")}` : "");
await app.close();
