/** @type {import("eslint").Linter.Config} */
export const schemaDescriptions = {
  files: ["src/**/types.ts"],
  rules: { "local/describe-schemas": "error" },
};
