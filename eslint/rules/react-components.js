/** @type {import("eslint").Linter.Config} */
export const reactComponents = {
  files: ["src/**/*.tsx"],
  rules: {
    "local/jsx-plain-expressions": "error",
    "local/jsx-map-component": "error",
    "local/jsx-no-ternary": "error",
    "local/single-component-export": "error",
  },
};
