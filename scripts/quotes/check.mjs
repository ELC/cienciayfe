// Builds every citation link in every Language, as the site does, and checks
// that the highlighted words are on the page the browser searches. Original
// words are searched before Google translates anything, so they're checked on
// the source; a stored translation is checked on the rendered translated page.
import process from "node:process";

import { renderedText } from "./chrome.mjs";
import { fragmentForm } from "./text.mjs";
import { loadApp, mapLimit, referencesOf } from "./load.mjs";

const marker = "#:~:text=";
const { shared, i18n, close } = await loadApp();
const references = referencesOf(shared, i18n.defaultLanguage);
const log = (line) => process.stdout.write(`${line}\n`);

/** How the link highlights: on the source, or on Google's translated page. */
function kindOf(reference, page, text) {
  if (page === reference.url.split("#")[0]) return "source";
  return text === reference.quote ? "original" : "translation";
}

const links = references.flatMap((reference) =>
  i18n.languages.map((language) => {
    const url = shared.citationUrl(reference, language);
    const [page, fragment] = url.split(marker);
    const text = decodeURIComponent(fragment);
    const kind = kindOf(reference, page, text);
    const searched = kind === "translation" ? page : reference.url;
    return { language, page, text, kind, searched };
  }),
);

const pages = new Map(links.map((link) => [link.searched, ""]));
log(`${links.length} links over ${pages.size} pages`);
let rendered = 0;
await mapLimit([...pages.keys()], 1, async (page) => {
  pages.set(page, fragmentForm(await renderedText(page, log)));
  rendered += 1;
  if (rendered % 20 === 0) log(`rendered ${rendered}/${pages.size}`);
});

const failures = links.filter(
  (link) => !pages.get(link.searched).includes(fragmentForm(link.text)),
);
const kinds = ["source", "original", "translation"];
for (const language of i18n.languages) {
  const mine = links.filter((link) => link.language === language);
  const failed = failures.filter((link) => link.language === language);
  const byKind = kinds.map((kind) => {
    const all = mine.filter((link) => link.kind === kind).length;
    const bad = failed.filter((link) => link.kind === kind).length;
    return `${kind} ${all - bad}/${all}`;
  });
  log(`${language}: ${mine.length - failed.length}/${mine.length} found`);
  log(`  ${byKind.join(", ")}`);
}
for (const link of failures) {
  log(`\n✗ ${link.language} (${link.kind}) ${link.page}\n  "${link.text}"`);
}
await close();
process.exitCode = failures.length > 0 ? 1 : 0;
