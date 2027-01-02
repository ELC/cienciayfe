import path from "node:path";

import { createServer } from "vite";

const root = path.resolve(import.meta.dirname, "../..");

const aliases = {
  "@shared": "src/shared/index.ts",
  "@i18n": "src/shared/i18n/index.ts",
  "@church": "src/domain/church/index.ts",
  "@reference": "src/domain/reference/index.ts",
  "@scientist": "src/domain/scientist/index.ts",
};

/**
 * The whole site's content, in every Language, with citation links built as
 * the site builds them. Loaded through Vite, which handles image imports.
 */
export async function loadApp() {
  const server = await createServer({
    root,
    configFile: false,
    logLevel: "error",
    appType: "custom",
    server: { middlewareMode: true, hmr: false, ws: false },
    define: {
      "import.meta.env.VITE_SITE_ORIGIN": JSON.stringify(
        "https://elc.github.io",
      ),
    },
    resolve: {
      alias: Object.fromEntries(
        Object.entries(aliases).map(([alias, file]) => [
          alias,
          path.join(root, file),
        ]),
      ),
    },
  });
  const load = (file) => server.ssrLoadModule(file);
  const scientists = await load("/src/content/scientists/all.ts");
  const { allChurchHistory } = await load("/src/content/church/all.ts");
  const reference = await load("/src/domain/reference/index.ts");
  const i18n = await load("/src/shared/i18n/index.ts");
  const site = siteOf(scientists, allChurchHistory(), reference);
  return { site, i18n, root, close: () => server.close() };
}

/** The content, by Language, and its citation links. */
function siteOf(scientists, church, reference) {
  const scientistsIn = (language) => scientists.allScientists(language);
  const quotesIn = (language) => [
    ...scientistsIn(language).flatMap((scientist) => scientist.quotes),
    ...church[language].quotes,
  ];
  return {
    scientists: scientistsIn,
    church: (language) => church[language],
    isTranslatable: reference.isTranslatable,
    translatedPageUrl: reference.translatedPageUrl,
    citationUrl: (ref, language) =>
      reference.citationUrl(ref, language, quotesIn(language)),
  };
}

function isReference(value) {
  return typeof value.url === "string" && typeof value.quote === "string";
}

/** The References under `roots`, once per source URL and Quote. */
function collect(roots) {
  const found = new Map();
  const seen = new Set();
  const walk = (value) => {
    if (value === null || typeof value !== "object" || seen.has(value)) {
      return;
    }
    seen.add(value);
    if (isReference(value)) {
      found.set(`${value.url}\n${value.quote}`, value);
      return;
    }
    Object.values(value).forEach(walk);
  };
  roots.forEach(walk);
  return [...found.values()];
}

/** Every Reference on the site. */
export function referencesOf(site, language) {
  return collect([site.scientists(language), site.church(language).events]);
}

/**
 * Each text folder with the References it cites and, by Language, the Quotes
 * its `<language>.ts` files list.
 */
export function foldersOf(site, languages) {
  const [first] = languages;
  const quotesOf = (pick) =>
    Object.fromEntries(languages.map((language) => [language, pick(language)]));
  const scientists = site.scientists(first).map(({ slug }) => {
    const inLanguage = (language) =>
      site.scientists(language).find((one) => one.slug === slug);
    return {
      folder: `src/content/scientists/${slug}`,
      references: collect([inLanguage(first)]),
      quotes: quotesOf((language) => inLanguage(language).quotes),
    };
  });
  const church = {
    folder: "src/content/church",
    references: collect([site.church(first).events]),
    quotes: quotesOf((language) => site.church(language).quotes),
  };
  return [...scientists, church];
}

/** Runs `task` over `items`, at most `limit` at a time, keeping order. */
export async function mapLimit(items, limit, task) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await task(items[index], index);
    }
  };
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}
