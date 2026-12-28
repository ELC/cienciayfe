import { type ChurchHistory, churchHistoryIn, type ChurchText } from "@church";
import type { Language } from "@i18n";

type TextModule = Partial<Record<Language, ChurchText>>;

const textFiles = import.meta.glob<TextModule>("./[a-z][a-z].ts");

/** The church events in one language. */
export async function loadChurchHistory(
  language: Language,
): Promise<ChurchHistory> {
  const [{ facts }, texts] = await Promise.all([
    import("./facts.js"),
    textFiles[`./${language}.ts`]?.(),
  ]);
  const text = texts?.[language];
  if (text === undefined) {
    throw new Error(`The church events have no ${language} text`);
  }
  return churchHistoryIn(facts, text);
}
