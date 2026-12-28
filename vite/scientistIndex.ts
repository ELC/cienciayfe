import path from "node:path";

import { type Plugin, runnerImport, type ViteDevServer } from "vite";

const moduleId = "virtual:scientist-index";
const builderFile = "src/content/scientists/all.ts";
const contentFolder = `${path.sep}src${path.sep}content${path.sep}`;

type Portrait = { src: string };
type Personal = { portrait: Portrait };
type Summary = { personal: Personal };
type Builder = { scientistSummaries: () => Record<string, Summary[]> };

export type ScientistIndexOptions = {
  root: string;
  alias: Record<string, string>;
  define: Record<string, string>;
  languages: readonly string[];
};

/** Loads one language's summaries on demand, like the rest of the content. */
function indexCode(languages: readonly string[]): string {
  const loaders = languages.map(
    (language) => `  ${language}: () => import("${moduleId}/${language}"),`,
  );
  return [
    "const loaders = {",
    ...loaders,
    "};",
    "export async function loadSummaries(language) {",
    "  return (await loaders[language]()).summaries;",
    "}",
  ].join("\n");
}

/**
 * Local portraits evaluate to root paths; importing them again lets the
 * build fingerprint them like any other image.
 */
function summariesCode(summaries: Summary[], root: string): string {
  const imports: string[] = [];
  const portraits = summaries.map(({ personal }, index) => {
    const { src } = personal.portrait;
    if (!src.startsWith("/src/")) {
      return JSON.stringify(src);
    }
    imports.push(
      `import portrait${index} from ${JSON.stringify(path.join(root, src))};`,
    );
    return `portrait${index}`;
  });
  const json = JSON.stringify(summaries);
  return [
    ...imports,
    `const portraits = [${portraits.join(", ")}];`,
    `export const summaries = ${json}.map((summary, index) => ({`,
    "  ...summary,",
    "  personal: {",
    "    ...summary.personal,",
    "    portrait: { ...summary.personal.portrait, src: portraits[index] },",
    "  },",
    "}));",
  ].join("\n");
}

/**
 * `virtual:scientist-index`: what lists show of every scientist, per
 * language, without loading their facts and text. It's built by evaluating
 * the content, which also checks every scientist, so bad content fails the
 * build (and shows in dev).
 */
export function scientistIndex(options: ScientistIndexOptions): Plugin {
  let built: Promise<Record<string, Summary[]>> | undefined;
  const build = () =>
    (built ??= runnerImport<Builder>(path.join(options.root, builderFile), {
      root: options.root,
      configFile: false,
      logLevel: "error",
      resolve: { alias: options.alias },
      define: options.define,
    }).then(({ module }) => module.scientistSummaries()));

  const reloadOnContentChange = (server: ViteDevServer): void => {
    server.watcher.on("change", (file) => {
      if (!file.includes(contentFolder)) return;
      built = undefined;
      for (const environment of Object.values(server.environments)) {
        for (const id of environment.moduleGraph.idToModuleMap.keys()) {
          if (!id.startsWith(`\0${moduleId}`)) continue;
          const node = environment.moduleGraph.getModuleById(id);
          if (node) environment.moduleGraph.invalidateModule(node);
        }
      }
    });
  };

  return {
    name: "scientist-index",
    resolveId(source) {
      return source.startsWith(moduleId) ? `\0${source}` : undefined;
    },
    async load(id) {
      if (id === `\0${moduleId}`) {
        return indexCode(options.languages);
      }
      if (!id.startsWith(`\0${moduleId}/`)) {
        return undefined;
      }
      const language = id.slice(`\0${moduleId}/`.length);
      const summaries = (await build())[language];
      if (summaries === undefined) {
        throw new Error(`No scientist index for "${language}"`);
      }
      return summariesCode(summaries, options.root);
    },
    configureServer: reloadOnContentChange,
  };
}
