/** @type {import("eslint").Linter.Config} */
export const restrictedSyntax = {
  rules: {
    "no-useless-concat": "error",
    "no-restricted-syntax": [
      "error",
      {
        selector:
          ":matches(FunctionDeclaration:not([id.name=/^[A-Z]/]), " +
          "ArrowFunctionExpression, FunctionExpression) > " +
          "ObjectPattern[properties.length>3]",
        message:
          "Too many destructured parameters (max 3); split the function or group related props.",
      },
      {
        selector: "VariableDeclarator > ObjectPattern[properties.length>3]",
        message:
          "Too many destructured variables (max 3); destructure only what this scope needs.",
      },
      {
        selector: ":function > TSTypeAnnotation.returnType TSUndefinedKeyword",
        message: "Don't return undefined; return null for a missing value.",
      },
      {
        selector: "CallExpression[callee.property.name=/^(nullable|nullish)$/]",
        message:
          "Don't make schema fields nullable; model the alternatives as separate schemas joined with z.union.",
      },
      {
        selector:
          "CallExpression[callee.property.name=/^(loose|passthrough|strip|catchall)$/], " +
          "MemberExpression[object.name='z'][property.name=/^(object|looseObject)$/]",
        message:
          "Schemas are strict: use z.strictObject and model each shape as its own schema joined with z.union.",
      },
      {
        selector:
          "CallExpression[callee.property.name=/^(strictObject|extend)$/] > " +
          "ObjectExpression[properties.length>8]",
        message:
          "Schemas have at most 8 fields; group related fields into named nested schemas.",
      },
      {
        selector:
          "CallExpression[callee.property.name='strictObject'] " +
          "CallExpression[callee.property.name='strictObject']",
        message:
          "Don't define object schemas inside other schemas; declare a " +
          "named one (const PersonalSchema = z.strictObject(...)) and use it.",
      },
      {
        selector: "TSTypeLiteral:not(TSTypeAliasDeclaration > TSTypeLiteral)",
        message:
          "Don't declare object types inline; declare a named type (e.g. type ScientistCardProps = { ... }) and use it.",
      },
      {
        selector:
          "Literal[value=/^[\\s\\S]{121,}$/], TemplateElement[value.raw=/^[\\s\\S]{121,}$/]",
        message:
          "String too long (max 120 chars); wrap it by concatenating shorter strings with +.",
      },
    ],
  },
};
