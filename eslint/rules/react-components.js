/** @type {import("eslint").Linter.Config} */
export const reactComponents = {
  files: ["src/**/*.tsx"],
  rules: { "local/single-component-export": "error" },
};
