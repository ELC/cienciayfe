/**
 * Content under `data/` (one file per scientist) is exempt.
 * @type {import("eslint").Linter.Config}
 */
export const fileLength = {
  ignores: ["**/data/**"],
  rules: {
    "max-lines": ["error", { max: 150 }],
  },
};
