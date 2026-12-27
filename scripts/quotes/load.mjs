import path from "node:path";

import { createServer } from "vite";

const root = path.resolve(import.meta.dirname, "../..");

/** Loads `@shared` and `@i18n` through Vite, which handles image imports. */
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
      alias: {
        "@shared": path.join(root, "src/shared/index.ts"),
        "@i18n": path.join(root, "src/shared/i18n/index.ts"),
      },
    },
  });
  const shared = await server.ssrLoadModule("/src/shared/index.ts");
  const i18n = await server.ssrLoadModule("/src/shared/i18n/index.ts");
  return { shared, i18n, root, close: () => server.close() };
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
export function referencesOf(shared, language) {
  const { scientists, churchEvents } = shared;
  return collect([scientists[language].byBirthYear, churchEvents[language]]);
}

/**
 * Each text folder with the References it cites and, by Language, the Quotes
 * its `<language>.ts` files list.
 */
export function foldersOf(shared, languages) {
  const [first] = languages;
  const quotesOf = (pick) =>
    Object.fromEntries(languages.map((language) => [language, pick(language)]));
  const scientists = shared.scientists[first].byBirthYear.map(({ slug }) => {
    const inLanguage = (language) =>
      shared.scientists[language].byBirthYear.find((one) => one.slug === slug);
    return {
      folder: `src/shared/scientists/data/${slug}`,
      references: collect([inLanguage(first)]),
      quotes: quotesOf((language) => inLanguage(language).quotes),
    };
  });
  const church = {
    folder: "src/shared/church/data",
    references: collect([shared.churchEvents[first]]),
    quotes: quotesOf((language) => shared.churchQuotes[language]),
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
