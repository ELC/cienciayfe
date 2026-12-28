type TextModule = Record<string, unknown>;
type Labels = Record<string, string>;

const files = import.meta.glob<TextModule>(
  ["./*/[a-z][a-z].ts", "!./navigation/*"],
  { eager: true },
);

function navOf(text: unknown): Labels {
  if (typeof text !== "object" || text === null || !("nav" in text)) {
    return {};
  }
  return text.nav as Labels;
}

/**
 * Every feature's nav labels, merged per language, for the `nav-labels` Vite
 * plugin. Throws when two features claim the same link id.
 */
export function navLabels(
  languages: readonly string[],
): Record<string, Labels> {
  const byLanguage = Object.fromEntries(
    languages.map((language) => [language, {} as Labels]),
  );
  for (const [file, module] of Object.entries(files)) {
    const language = /\/([a-z]{2})\.ts$/.exec(file)?.[1] ?? "";
    const merged = byLanguage[language];
    if (merged === undefined) continue;
    for (const [id, label] of Object.entries(navOf(module[language]))) {
      if (id in merged) throw new Error(`Nav link "${id}" is defined twice`);
      merged[id] = label;
    }
  }
  return byLanguage;
}
