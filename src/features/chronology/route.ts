import {
  loadChurchHistory,
  loadLabels,
  loadScientists,
  loadText,
} from "@content";
import { languageOf } from "@i18n";
import { headFrom, type LanguageParams } from "@seo";

type LoaderContext = { params: LanguageParams };

async function loader({ params }: LoaderContext) {
  const language = languageOf(params.lang);
  const [text, scientists, church, labels] = await Promise.all([
    loadText("chronology", language),
    loadScientists(language),
    loadChurchHistory(language),
    loadLabels(language),
  ]);
  return { text, scientists, church, labels };
}

export type ChronologyPageData = Awaited<ReturnType<typeof loader>>;

export const chronologyRoute = {
  loader,
  head: headFrom((data: ChronologyPageData) => data.text.meta),
};
