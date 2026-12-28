import path from "node:path";
import { fileURLToPath } from "node:url";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type PluginOption } from "vite";

import { type Language, languages } from "./src/shared/i18n/language.ts";
import { navLabels, scientistIndex } from "./vite/index.ts";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** Each barrel's alias; `@features/<name>` and `@widgets/<name>` are below. */
const aliases: Record<string, string> = Object.fromEntries(
  Object.entries({
    "@shared": "src/shared/index.ts",
    "@i18n": "src/shared/i18n/index.ts",
    "@seo": "src/shared/seo/index.ts",
    "@church": "src/domain/church/index.ts",
    "@reference": "src/domain/reference/index.ts",
    "@scientist": "src/domain/scientist/index.ts",
    "@content": "src/content/index.ts",
    "@styles": "src/styles",
  }).map(([alias, file]) => [alias, path.join(projectRoot, file)]),
);

const siteOrigin = "https://elc.github.io";
const base = process.env.VITE_BASE ?? "/";

const define = {
  "import.meta.env.VITE_SITE_ORIGIN": JSON.stringify(siteOrigin),
};

type SitemapOptions = { exclude: boolean };
type PrerenderPage = { path: string; sitemap?: SitemapOptions };

/** Seeds one language's crawl; its random page is kept out of the sitemap. */
function languagePages(language: Language): PrerenderPage[] {
  return [
    { path: `${base}${language}/` },
    { path: `${base}${language}/catalog/random/`, sitemap: { exclude: true } },
  ];
}

/** TanStack Start with static prerendering; `build` is false in dev. */
function startPlugin(build: boolean): PluginOption {
  return tanstackStart({
    srcDirectory: "src",
    router: {
      entry: "app/router.ts",
      basepath: base,
      routesDirectory: "app/routes",
      generatedRouteTree: "app/routeTree.gen.ts",
    },
    // Crawled paths keep the base, so seeds carry it too and the sitemap
    // host is the bare origin.
    prerender: {
      enabled: true,
      crawlLinks: true,
      autoStaticPathsDiscovery: false,
    },
    // The root only redirects; each language's home seeds its own crawl.
    pages: [
      { path: base, sitemap: { exclude: true } },
      ...languages.flatMap(languagePages),
    ],
    // GitHub Pages serves 404.html for unknown paths. Build only: in dev,
    // SPA mode renders every page as the empty shell.
    spa: {
      enabled: build,
      prerender: { outputPath: "/404", crawlLinks: false },
    },
    sitemap: { host: siteOrigin },
  });
}

export default defineConfig(({ command }) => ({
  base,
  define,
  resolve: {
    // One alias per feature, so each route loads only its own feature.
    alias: [
      {
        find: /^@features\/([a-z-]+)$/,
        replacement: path.join(projectRoot, "src/features/$1/index.ts"),
      },
      {
        find: /^@widgets\/([a-z-]+)$/,
        replacement: path.join(projectRoot, "src/widgets/$1/index.ts"),
      },
      ...Object.entries(aliases).map(([find, replacement]) => ({
        find,
        replacement,
      })),
    ],
  },
  plugins: [
    navLabels({ root: projectRoot, alias: aliases, define, languages }),
    scientistIndex({ root: projectRoot, alias: aliases, define, languages }),
    startPlugin(command === "build"),
    react(),
  ],
}));
