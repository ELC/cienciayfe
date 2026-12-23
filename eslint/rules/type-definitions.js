/**
 * Data shapes are Zod schemas in types.ts with z.infer types; everything else uses named type aliases.
 * Ambient declarations (*.d.ts) keep interfaces, which they need for declaration merging.
 * @type {import("eslint").Linter.Config}
 */
export const typeDefinitions = {
  files: ["src/**/*.{ts,tsx}"],
  ignores: ["**/*.d.ts"],
  rules: {
    "@typescript-eslint/consistent-type-definitions": ["error", "type"],
  },
};
