/** @type {import("eslint").Linter.Config} */
export const featureBarrels = {
  files: ["src/features/*/index.ts"],
  rules: {
    "local/require-files": ["error", { files: ["page.tsx", "page.scss"] }],
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            regex: "^\\.\\/[^/]+\\/",
            message:
              "A feature barrel only imports files at the root of its feature (page.tsx); compose components in page.tsx.",
          },
        ],
      },
    ],
  },
};
