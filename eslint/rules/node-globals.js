import globals from "globals";

/** @type {import("eslint").Linter.Config} */
export const nodeGlobals = {
  files: ["*.{js,ts}", "eslint/**/*.js", "scripts/quotes/**/*.mjs"],
  languageOptions: { globals: globals.node },
};
