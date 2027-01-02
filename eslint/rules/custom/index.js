import completeTranslations from "./complete-translations.js";
import describeSchemas from "./describe-schemas.js";
import jsxMapComponent from "./jsx-map-component.js";
import jsxNoTernary from "./jsx-no-ternary.js";
import jsxPlainExpressions from "./jsx-plain-expressions.js";
import requireBarrel from "./require-barrel.js";
import requireFiles from "./require-files.js";
import singleComponentExport from "./single-component-export.js";

/** @type {import("eslint").Linter.Config} */
export const customRules = {
  plugins: {
    local: {
      meta: { name: "local" },
      rules: {
        "complete-translations": completeTranslations,
        "describe-schemas": describeSchemas,
        "jsx-map-component": jsxMapComponent,
        "jsx-no-ternary": jsxNoTernary,
        "jsx-plain-expressions": jsxPlainExpressions,
        "require-barrel": requireBarrel,
        "require-files": requireFiles,
        "single-component-export": singleComponentExport,
      },
    },
  },
};
