import { resolve } from "node:path";

import boundaries from "eslint-plugin-boundaries";

/** @type {import("eslint").Linter.Config} */
export const architectureBoundaries = {
  files: ["src/**/*.{ts,tsx}"],
  plugins: { boundaries },
  settings: {
    "boundaries/root-path": resolve(import.meta.dirname, "../.."),
    "import/resolver": {
      typescript: { project: "tsconfig.app.json" },
    },
    "boundaries/elements": [
      { type: "app", pattern: "src/app", partialMatch: false },
      {
        type: "feature",
        pattern: "src/features/*",
        partialMatch: false,
        capture: ["name"],
      },
      {
        type: "widget",
        pattern: "src/widgets/*",
        partialMatch: false,
        capture: ["name"],
      },
      {
        type: "domain",
        pattern: "src/domain/*",
        partialMatch: false,
        capture: ["name"],
      },
      { type: "domains", pattern: "src/domain", partialMatch: false },
      { type: "content", pattern: "src/content", partialMatch: false },
      { type: "shared", pattern: "src/shared", partialMatch: false },
      { type: "styles", pattern: "src/styles", partialMatch: false },
    ],
    "boundaries/files": [
      { pattern: "src/features/index.ts", category: "registry" },
      { pattern: "src/widgets/index.ts", category: "widget-registry" },
      { pattern: "src/features/*/index.ts", category: "feature-entry" },
      { pattern: "src/widgets/*/index.ts", category: "widget-entry" },
      { pattern: "src/*.d.ts", category: "ambient" },
      { pattern: "src/**/types.ts", category: "schema" },
    ],
  },
  rules: {
    ...boundaries.configs.strict.rules,
    "local/require-barrel": "error",
    "boundaries/dependencies": [
      "error",
      {
        default: "disallow",
        checkUnknownLocals: true,
        checkAllOrigins: true,
        policies: [
          {
            from: { file: { categories: "ambient" } },
            allow: { to: { element: { types: ["app", "domain", "shared"] } } },
          },
          {
            from: { element: { type: "app" } },
            allow: [
              { to: { file: { categories: "feature-entry" } } },
              { to: { file: { categories: "widget-entry" } } },
              {
                to: {
                  element: { types: ["content", "domain", "shared", "styles"] },
                },
              },
            ],
          },
          {
            from: { element: { type: "domains" } },
            allow: { to: { element: { type: "domain" } } },
          },
          {
            from: { element: { type: "domain" } },
            allow: { to: { element: { types: ["domain", "shared"] } } },
          },
          {
            from: { element: { type: "content" } },
            allow: [
              { to: { element: { types: ["domain", "shared"] } } },
              { to: { module: { source: "virtual:scientist-index" } } },
            ],
          },
          {
            from: { file: { categories: "registry" } },
            allow: { to: { element: { types: ["feature", "shared"] } } },
          },
          {
            from: { file: { categories: "widget-registry" } },
            allow: { to: { element: { type: "widget" } } },
          },
          {
            from: { element: { types: ["feature", "widget"] } },
            allow: {
              to: { element: { types: ["content", "domain", "shared"] } },
            },
          },
          { allow: { to: { module: { origin: ["external", "core"] } } } },
          {
            disallow: { to: { module: { source: "zod" } } },
            message:
              "Only types.ts files may import zod; define schemas in the folder's types.ts.",
          },
          {
            from: { file: { categories: "schema" } },
            allow: { to: { module: { source: "zod" } } },
          },
        ],
      },
    ],
  },
};
