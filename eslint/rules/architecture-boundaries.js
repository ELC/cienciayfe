import boundaries from "eslint-plugin-boundaries";

/** @type {import("eslint").Linter.Config} */
export const architectureBoundaries = {
  files: ["src/**/*.{ts,tsx}"],
  plugins: { boundaries },
  settings: {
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
      { type: "shared", pattern: "src/shared", partialMatch: false },
      { type: "styles", pattern: "src/styles", partialMatch: false },
    ],
    "boundaries/files": [
      { pattern: "src/main.tsx", category: "entry" },
      { pattern: "src/features/index.ts", category: "registry" },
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
            from: { file: { categories: "entry" } },
            allow: { to: { element: { types: ["app", "styles"] } } },
          },
          {
            from: { file: { categories: "ambient" } },
            allow: { to: { element: { type: "app" } } },
          },
          {
            from: { element: { type: "app" } },
            allow: [
              { to: { file: { categories: "registry" } } },
              { to: { element: { type: "shared" } } },
            ],
          },
          {
            from: { file: { categories: "registry" } },
            allow: { to: { element: { types: ["feature", "shared"] } } },
          },
          {
            from: { element: { type: "feature" } },
            allow: { to: { element: { type: "shared" } } },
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
