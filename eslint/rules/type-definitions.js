/**
 * `*.d.ts` files keep interfaces: declaration merging needs them.
 * @type {import("eslint").Linter.Config}
 */
export const typeDefinitions = {
  files: ["src/**/*.{ts,tsx}"],
  ignores: ["**/*.d.ts"],
  rules: {
    "@typescript-eslint/consistent-type-definitions": ["error", "type"],
  },
};
