/** @type {import("eslint").Linter.Config} */
export const eslintFolderBarrels = {
  files: ["eslint/**/*.js"],
  rules: { "local/require-barrel": ["error", { root: "." }] },
};
