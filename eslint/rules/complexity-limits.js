import sonarjs from "eslint-plugin-sonarjs";

/** @type {import("eslint").Linter.Config} */
export const complexityLimits = {
  plugins: { sonarjs },
  rules: {
    complexity: ["error", { max: 10, variant: "modified" }],
    "max-depth": ["error", 3],
    "max-params": ["error", 3],
    "max-statements": ["error", 15],
    "max-lines-per-function": ["error", 50],
    "max-nested-callbacks": ["error", 5],
    "sonarjs/cognitive-complexity": ["error", 15],
  },
};
