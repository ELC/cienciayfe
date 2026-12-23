import globals from "globals";

/** @type {import("eslint").Linter.Config} */
export const nodeGlobals = {
  files: ["*.{js,ts}", "eslint/**/*.js"],
  languageOptions: { globals: globals.node },
};
