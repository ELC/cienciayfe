/**
 * Quotes whose wording on the translated page awaits a human review; until
 * then, readers in other languages get the untranslated source.
 */
const pending = [
  "ma mère, Antoinette Begon",
  "il prenoit du charbon et faisoit des figures",
  "the reasons for this were absolutely private",
  "never seen anything incompatible between those things of man",
  "those higher things concerning his future",
  "Long-time teacher Thomas Makitta",
  "both philosophers, and the composer",
  "which I hardly venture to hope",
];

/** @type {import("eslint").Linter.Config} */
export const translations = {
  files: ["src/shared/scientists/data/*/*.ts", "src/shared/church/data/*.ts"],
  rules: { "local/complete-translations": ["error", { pending }] },
};
