/** @type {import("eslint").Linter.Config} */
export const barrelImports = {
  files: ["src/**/index.{ts,tsx}", "eslint/**/index.js"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            regex: "^\\.\\/[^/]+\\/(?!index\\.js$)",
            message:
              "A barrel only imports files in its own folder or the barrel of a direct subfolder (./<folder>/index.js).",
          },
        ],
      },
    ],
  },
};
