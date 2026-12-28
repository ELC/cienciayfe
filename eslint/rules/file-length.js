/**
 * Content (`src/content/`, and `data/` folders) is exempt.
 * @type {import("eslint").Linter.Config}
 */
export const fileLength = {
  ignores: ["**/data/**", "src/content/**"],
  rules: {
    "max-lines": ["error", { max: 150 }],
  },
};
