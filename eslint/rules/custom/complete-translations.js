import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

import { unproxiable } from "../../../src/domain/reference/unproxiable.ts";
import { constIn, parseFile, UNKNOWN } from "./static-value.js";
import { quoteGaps, textGaps } from "./translation-gaps.js";

const languageFile = /^([a-z]{2})\.ts$/;

const isTranslatable = (url) =>
  !unproxiable.some((pattern) => pattern.test(url));

function isReference(value) {
  return typeof value.url === "string" && typeof value.quote === "string";
}

/** Every Reference in the facts, found wherever it's nested. */
function referencesIn(value, found = []) {
  if (value === null || typeof value !== "object" || value === UNKNOWN) {
    return found;
  }
  if (isReference(value)) {
    found.push(value);
  } else {
    Object.values(value).forEach((child) => referencesIn(child, found));
  }
  return found;
}

/** Each sibling `<language>.ts`'s text; the linted one from its own AST. */
function textsIn(dir, language, program) {
  const languages = readdirSync(dir)
    .map((file) => languageFile.exec(file)?.[1])
    .filter(Boolean);
  return Object.fromEntries(
    languages.map((name) => {
      const ast =
        name === language ? program : parseFile(path.join(dir, `${name}.ts`));
      return [name, constIn(ast, name)];
    }),
  );
}

function quotesOf(text) {
  return Array.isArray(text?.quotes) ? text.quotes : [];
}

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "problem",
    docs: {
      description:
        "Require every Language's text to match the facts next to it and to " +
        "word every Quote from a page in another language",
    },
    schema: [
      {
        type: "object",
        properties: {
          pending: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
      },
    ],
    messages: { gap: "{{ gap }} (facts.ts and its sibling languages)" },
  },
  create(context) {
    const dir = path.dirname(context.filename);
    const language = languageFile.exec(path.basename(context.filename))?.[1];
    const factsFile = path.join(dir, "facts.ts");
    if (language === undefined || !existsSync(factsFile)) return {};
    return {
      Program(program) {
        const facts = constIn(parseFile(factsFile), "facts");
        const texts = textsIn(dir, language, program);
        const quotes = Object.fromEntries(
          Object.entries(texts).map(([name, text]) => [name, quotesOf(text)]),
        );
        const pending = new Set(context.options[0]?.pending ?? []);
        const references = referencesIn(facts);
        const gaps = [
          ...textGaps(facts, texts[language]),
          ...quoteGaps(
            { references, quotes, pending },
            language,
            isTranslatable,
          ),
        ];
        for (const gap of gaps) {
          context.report({ node: program, messageId: "gap", data: { gap } });
        }
      },
    };
  },
};
