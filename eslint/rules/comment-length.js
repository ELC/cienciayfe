/**
 * Prettier never rewraps comments, so only comment lines are checked.
 * @type {import("eslint").Linter.Config}
 */
export const commentLength = {
  rules: {
    "max-len": [
      "error",
      { code: Number.MAX_SAFE_INTEGER, comments: 80, ignoreUrls: true },
    ],
  },
};
