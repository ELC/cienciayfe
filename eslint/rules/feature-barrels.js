const onlyRootFiles = {
  regex: "^\\.\\/[^/]+\\/",
  message:
    "A feature barrel only imports files at the root of its feature (page.tsx); compose components in page.tsx.",
};

const onlyComponents = {
  regex: "^\\.\\/(?!components\\/index\\.js$)",
  message:
    "A widget barrel only exports from ./components/index.js; widgets have no page.",
};

/** @type {import("eslint").Linter.Config[]} */
export const featureBarrels = [
  {
    files: ["src/features/*/index.ts"],
    rules: {
      "local/require-files": ["error", { files: ["page.tsx", "page.scss"] }],
      "no-restricted-imports": ["error", { patterns: [onlyRootFiles] }],
    },
  },
  {
    files: ["src/widgets/*/index.ts"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [onlyComponents] }],
    },
  },
];
