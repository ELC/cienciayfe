/** @type {import("eslint").Linter.Config} */
export const restrictedSyntax = {
  rules: {
    "no-restricted-syntax": [
      "error",
      {
        selector: ":function > ObjectPattern[properties.length>3]",
        message: "Too many destructured parameters (max 3); split the function or group related props.",
      },
      {
        selector: "VariableDeclarator > ObjectPattern[properties.length>3]",
        message: "Too many destructured variables (max 3); destructure only what this scope needs.",
      },
      {
        selector: ":function > TSTypeAnnotation.returnType TSUndefinedKeyword",
        message: "Don't return undefined; return null for a missing value.",
      },
      {
        selector: "CallExpression[callee.property.name=/^(nullable|nullish)$/]",
        message: "Don't make schema fields nullable; model the alternatives as separate schemas joined with z.union.",
      },
      {
        selector: "TSTypeLiteral:not(TSTypeAliasDeclaration > TSTypeLiteral)",
        message: "Don't declare object types inline; declare a named type (e.g. type ScientistCardProps = { ... }) and use it.",
      },
      {
        selector: "Literal[value=/^[\\s\\S]{121,}$/], TemplateElement[value.raw=/^[\\s\\S]{121,}$/]",
        message: "String too long (max 120 chars); wrap it by concatenating shorter strings with +.",
      },
    ],
  },
};
